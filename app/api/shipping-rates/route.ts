import { NextResponse } from 'next/server'
import { COUNTRIES, CARRIERS, MARGIN, SERVICE_FEE_EUR } from '@/lib/shipping/rates'
import { chargeableWeight } from '@/lib/shipping/volumetric'

interface ShippingRequest {
  countryCode: string
  weightKg: number
  lengthCm: number
  widthCm: number
  heightCm: number
}

interface ShippoRate {
  provider?: unknown
  servicelevel?: unknown
  amount?: unknown
  currency?: unknown
  estimated_days?: unknown
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function validRequest(value: unknown): value is ShippingRequest {
  if (!isRecord(value)) return false
  const { countryCode, weightKg, lengthCm, widthCm, heightCm } = value
  return (
    typeof countryCode === 'string' &&
    COUNTRIES.some((country) => country.code === countryCode) &&
    [weightKg, lengthCm, widthCm, heightCm].every(
      (dimension) => typeof dimension === 'number' && Number.isFinite(dimension) && dimension > 0,
    )
  )
}

function carrierFor(provider: unknown) {
  if (typeof provider !== 'string') return undefined
  const normalized = provider.toLowerCase()
  return CARRIERS.find((carrier) => normalized.includes(carrier.id))
}

function serviceName(servicelevel: unknown): string {
  if (typeof servicelevel === 'string') return servicelevel
  if (isRecord(servicelevel)) {
    if (typeof servicelevel.name === 'string') return servicelevel.name
    if (typeof servicelevel.token === 'string') return servicelevel.token
  }
  return 'Standard'
}

function estimatedDays(value: unknown): number | null {
  const days = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(days) && days > 0 ? days : null
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json()
    if (!validRequest(body)) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid destination, weight, and parcel dimensions.' },
        { status: 400 },
      )
    }

    const token = process.env.SHIPPO_API_TOKEN
    if (!token) {
      console.error('Shippo API token is missing.')
      return NextResponse.json(
        { success: false, error: 'Live shipping rates are not configured.' },
        { status: 503 },
      )
    }

    const country = COUNTRIES.find((item) => item.code === body.countryCode)
    if (!country) {
      return NextResponse.json({ success: false, error: 'Unsupported destination country.' }, { status: 400 })
    }

    const weight = chargeableWeight(body.weightKg, body.lengthCm, body.widthCm, body.heightCm)
    const response = await fetch('https://api.goshippo.com/shipments/', {
      method: 'POST',
      headers: {
        Authorization: `ShippoToken ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        address_from: {
          name: 'Misbar',
          street1: 'Musterstr.',
          city: 'Frankfurt',
          zip: '60311',
          country: 'DE',
          phone: '+491701234567',
        },
        address_to: {
          country: body.countryCode,
          city: 'Riyadh',
          zip: '12333',
          name: 'Customer',
        },
        parcels: [
          {
            length: String(body.lengthCm),
            width: String(body.widthCm),
            height: String(body.heightCm),
            distance_unit: 'cm',
            weight: String(weight),
            mass_unit: 'kg',
          },
        ],
        async: false,
      }),
      signal: AbortSignal.timeout(15_000),
    })

    if (!response.ok) {
      console.error(`Shippo rate request failed with HTTP ${response.status}.`)
      return NextResponse.json(
        { success: false, error: `Shippo could not calculate rates (HTTP ${response.status}).` },
        { status: 502 },
      )
    }

    const payload: unknown = await response.json()
    const rawRates = isRecord(payload) && Array.isArray(payload.rates) ? payload.rates : []
    const rates = rawRates.flatMap((rawRate) => {
      if (!isRecord(rawRate)) return []
      const rate = rawRate as ShippoRate
      const carrier = carrierFor(rate.provider)
      const amount = typeof rate.amount === 'string' ? Number(rate.amount) : Number.NaN
      const currency = typeof rate.currency === 'string' ? rate.currency.toUpperCase() : ''
      if (!carrier || !Number.isFinite(amount) || amount < 0 || !currency) return []

      const amountEur = currency === 'EUR' ? amount : amount * 0.92
      const priceEur = Math.round(
        (amountEur * (1 + MARGIN) + SERVICE_FEE_EUR + country.processingFee) * 100,
      ) / 100

      return [{
        carrier: carrier.name,
        service: serviceName(rate.servicelevel),
        priceEur,
        days: estimatedDays(rate.estimated_days),
      }]
    })

    if (rates.length === 0) {
      console.error('Shippo returned no supported UPS, DHL, or FedEx rates.')
      return NextResponse.json(
        { success: false, error: 'Shippo returned no supported UPS, DHL, or FedEx rates.' },
        { status: 502 },
      )
    }

    rates.sort((a, b) => a.priceEur - b.priceEur)
    return NextResponse.json({ success: true, rates: rates.slice(0, 5) })
  } catch (error) {
    console.error('Unable to retrieve live shipping rates from Shippo.', error)
    return NextResponse.json(
      { success: false, error: 'Unable to retrieve live shipping rates.' },
      { status: 502 },
    )
  }
}
