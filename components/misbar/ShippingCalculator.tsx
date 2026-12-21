'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { animate as animateValue, AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Clock3, LoaderCircle, Package, Ruler, Truck, Weight } from 'lucide-react'
import { COUNTRIES, MARGIN, SERVICE_FEE_EUR } from '@/lib/shipping/rates'
import { chargeableWeight } from '@/lib/shipping/volumetric'
import { useLanguage } from './language-provider'

interface ShippingRate {
  carrier: string
  service: string
  priceEur: number
  days: number | null
}

interface SelectedRate {
  carrier: string
  service: string
  priceEur: number
  days: string
}

interface RateResponse {
  success: boolean
  rates?: ShippingRate[]
  error?: string
}

const FALLBACK_RATES = [
  { carrier: 'UPS', service: 'Express', base: 25, perKg: 9.5, days: 3 },
  { carrier: 'Deutsche Post', service: 'Standard', base: 18, perKg: 7, days: 7 },
]
const FALLBACK_ENABLED = process.env.NEXT_PUBLIC_SHIPPING_FALLBACK !== 'false'

function AnimatedPrice({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(value)
  const previousValue = useRef(value)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) {
      previousValue.current = value
      setDisplayValue(value)
      return
    }

    const controls = animateValue(previousValue.current, value, {
      duration: 0.65,
      ease: 'easeOut',
      onUpdate: setDisplayValue,
    })
    previousValue.current = value
    return () => controls.stop()
  }, [prefersReducedMotion, value])

  return (
    <motion.p className="shrink-0 text-xl font-extrabold tabular-nums text-[#0F4C3A]" dir="ltr">
      €{displayValue.toFixed(2)}
    </motion.p>
  )
}

export function ShippingCalculator({ onSelectRate }: { onSelectRate: (rate: SelectedRate) => void }) {
  const { lang, dir } = useLanguage()
  const isArabic = lang === 'ar'
  const [countryCode, setCountryCode] = useState<(typeof COUNTRIES)[number]['code']>('SA')
  const [weightKg, setWeightKg] = useState('1')
  const [lengthCm, setLengthCm] = useState('30')
  const [widthCm, setWidthCm] = useState('20')
  const [heightCm, setHeightCm] = useState('10')
  const [rates, setRates] = useState<ShippingRate[] | null>(null)
  const [usingFallback, setUsingFallback] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const configurationWarning = isArabic
    ? 'الأسعار تقديرية بناءً على متوسطات الناقلين. سنؤكد السعر النهائي عند الطلب.'
    : "Rates are estimates based on carrier averages. We'll confirm the final price on request."

  const selectedCountry = COUNTRIES.find((country) => country.code === countryCode)!
  const parsedWeight = Number(weightKg)
  const parsedLength = Number(lengthCm)
  const parsedWidth = Number(widthCm)
  const parsedHeight = Number(heightCm)
  const dimensionsValid = [parsedWeight, parsedLength, parsedWidth, parsedHeight].every(
    (value) => Number.isFinite(value) && value > 0,
  )
  const chargeWeight = dimensionsValid
    ? chargeableWeight(parsedWeight, parsedLength, parsedWidth, parsedHeight)
    : 0

  const fallbackRates: ShippingRate[] = FALLBACK_RATES.map((rate) => ({
    carrier: rate.carrier,
    service: rate.service,
    priceEur: Math.round(
      ((rate.base + rate.perKg * chargeWeight) * (1 + MARGIN) +
        SERVICE_FEE_EUR +
        selectedCountry.processingFee) *
        100,
    ) / 100,
    days: rate.days,
  }))

  async function calculateRates(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setRates(null)
    setUsingFallback(false)

    if (!dimensionsValid) {
      setError(isArabic ? 'أدخل وزناً وأبعاداً صحيحة أكبر من صفر.' : 'Enter a valid weight and dimensions greater than zero.')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/shipping-rates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          countryCode,
          weightKg: parsedWeight,
          lengthCm: parsedLength,
          widthCm: parsedWidth,
          heightCm: parsedHeight,
        }),
      })
      const result = (await response.json()) as RateResponse

      if (!response.ok || !result.success || !result.rates?.length) {
        setRates(FALLBACK_ENABLED ? fallbackRates : null)
        setUsingFallback(FALLBACK_ENABLED)
        setError(
          result.error === 'Live shipping rates are not configured.'
            ? configurationWarning
            : result.error || (isArabic ? 'تعذّر جلب الأسعار المباشرة.' : 'Live rates could not be retrieved.'),
        )
        return
      }

      setRates(result.rates)
    } catch {
      setRates(FALLBACK_ENABLED ? fallbackRates : null)
      setUsingFallback(FALLBACK_ENABLED)
      setError(isArabic ? 'تعذّر الاتصال بخدمة الأسعار المباشرة.' : 'Could not connect to live rates.')
    } finally {
      setIsLoading(false)
    }
  }

  const fastestDays = rates
    ?.map((rate) => rate.days)
    .filter((days): days is number => days !== null)
    .reduce<number | null>((fastest, days) => (fastest === null || days < fastest ? days : fastest), null)
  const cheapestPrice = rates?.length ? Math.min(...rates.map((rate) => rate.priceEur)) : null

  return (
    <section id="calculator" className="relative overflow-hidden bg-[#FBF9F5] py-20 text-[#111613] sm:py-24" dir={dir}>
      <div className="container-x relative z-10 mx-auto max-w-5xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#1F7A5E]/20 bg-[#1F7A5E]/5 px-4 py-2 text-sm font-semibold text-[#0F4C3A]">
            <Truck className="h-4 w-4" />
            {isArabic ? 'حاسبة الشحن' : 'Shipping calculator'}
          </span>
          <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
            {isArabic ? 'احسب تكلفة شحنتك' : 'Calculate your shipping cost'}
          </h2>
          <p className="mt-3 text-[#4A5550]">
            {isArabic
              ? 'قارن أسعار UPS وDHL وFedEx حسب الوزن والأبعاد والوجهة.'
              : 'Compare UPS, DHL and FedEx rates by weight, dimensions and destination.'}
          </p>
        </div>

        <form onSubmit={calculateRates} className="rounded-3xl border border-[#1F7A5E]/15 bg-white p-6 shadow-xl shadow-[#0F4C3A]/5 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-semibold text-[#4A5550]">
              {isArabic ? 'بلد الوجهة' : 'Destination country'}
              <select
                value={countryCode}
                onChange={(event) => setCountryCode(event.target.value as (typeof COUNTRIES)[number]['code'])}
                className="mt-2 w-full rounded-xl border border-[#1F7A5E]/20 bg-[#FBF9F5] px-4 py-3 tabular-nums text-[#111613] outline-none transition-[border-color,box-shadow,background-color] duration-200 focus:border-[#1F7A5E] focus:bg-white focus:ring-4 focus:ring-[#1F7A5E]/10"
              >
                {COUNTRIES.map((country) => (
                  <option key={country.code} value={country.code}>
                    {isArabic ? country.nameAr : country.nameEn}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm font-semibold text-[#4A5550]">
              <span className="flex items-center gap-2">
                <Weight className="h-4 w-4 text-[#1F7A5E]" />
                {isArabic ? 'الوزن (كجم)' : 'Weight (kg)'}
              </span>
              <input
                type="number"
                min="0.1"
                step="0.1"
                required
                value={weightKg}
                onChange={(event) => setWeightKg(event.target.value)}
                className="mt-2 w-full rounded-xl border border-[#1F7A5E]/20 bg-[#FBF9F5] px-4 py-3 text-[#111613] outline-none transition-[border-color,box-shadow,background-color] duration-200 focus:border-[#1F7A5E] focus:bg-white focus:ring-4 focus:ring-[#1F7A5E]/10"
                dir="ltr"
              />
            </label>

            <fieldset className="sm:col-span-2">
              <legend className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#4A5550]">
                <Ruler className="h-4 w-4 text-[#1F7A5E]" />
                {isArabic ? 'أبعاد الطرد (سم)' : 'Parcel dimensions (cm)'}
              </legend>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: isArabic ? 'الطول' : 'Length', value: lengthCm, setter: setLengthCm },
                  { label: isArabic ? 'العرض' : 'Width', value: widthCm, setter: setWidthCm },
                  { label: isArabic ? 'الارتفاع' : 'Height', value: heightCm, setter: setHeightCm },
                ].map((dimension) => (
                  <label key={dimension.label} className="text-xs text-[#4A5550]">
                    {dimension.label}
                    <input
                      type="number"
                      min="1"
                      step="1"
                      required
                      value={dimension.value}
                      onChange={(event) => dimension.setter(event.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#1F7A5E]/20 bg-[#FBF9F5] px-3 py-3 text-sm tabular-nums text-[#111613] outline-none transition-[border-color,box-shadow,background-color] duration-200 focus:border-[#1F7A5E] focus:bg-white focus:ring-4 focus:ring-[#1F7A5E]/10"
                      dir="ltr"
                    />
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <p className="mt-4 text-xs text-[#4A5550]">
            {isArabic ? 'يُحتسب السعر على أساس الوزن الفعلي أو الحجمي، أيهما أكبر.' : 'Rates use actual or volumetric weight, whichever is greater.'}
            {dimensionsValid && (
              <span className="ms-1 tabular-nums" dir="ltr">
                ({chargeWeight.toFixed(2)} kg)
              </span>
            )}
          </p>

          <button
            type="submit"
            disabled={isLoading}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F4C3A] px-6 py-4 font-bold text-white transition hover:bg-[#1F7A5E] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? (
              <>
                <LoaderCircle className="h-5 w-5 animate-spin" />
                {isArabic ? 'جارٍ حساب الأسعار...' : 'Calculating rates...'}
              </>
            ) : (
              <>
                <Package className="h-5 w-5" />
                {isArabic ? 'احسب الشحن' : 'Calculate'}
              </>
            )}
          </button>
        </form>

        {error && (
          <p role="status" className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
            {error}
            {usingFallback && (
              <span className="ms-1">
                {error !== configurationWarning &&
                  (isArabic ? 'نعرض الأسعار التقديرية البديلة.' : 'Showing estimated fallback rates.')}
              </span>
            )}
          </p>
        )}

        <AnimatePresence mode="wait">
          {rates && (
            <motion.div
              key={`${countryCode}-${usingFallback ? 'fallback' : 'live'}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="mt-8 grid gap-4 md:grid-cols-2"
            >
              {rates.map((rate, index) => {
                const isCheapest = rate.priceEur === cheapestPrice
                const isFastest = fastestDays !== null && rate.days === fastestDays
                return (
                  <motion.article
                    key={`${rate.carrier}-${rate.service}-${index}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.06 }}
                    className={`rounded-2xl border bg-white p-5 ${
                      isCheapest ? 'border-[#1F7A5E]/50' : 'border-[#1F7A5E]/15'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#1F7A5E]/10 text-[#0F4C3A]">
                            <Truck className="h-5 w-5" />
                          </span>
                          <div>
                            <h3 className="font-bold">{rate.carrier}</h3>
                            <p className="text-sm text-[#4A5550]">{rate.service}</p>
                          </div>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {isCheapest && (
                            <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-[#0F4C3A]">
                              {isArabic ? 'الأقل سعراً' : 'Cheapest'}
                            </span>
                          )}
                          {isFastest && (
                            <span className="rounded-full bg-sky-500/10 px-2.5 py-1 text-xs font-semibold text-sky-800">
                              {isArabic ? 'الأسرع' : 'Fastest'}
                            </span>
                          )}
                        </div>
                      </div>
                      <AnimatedPrice value={rate.priceEur} />
                    </div>
                    <p className="mt-4 flex items-center gap-2 text-sm text-[#4A5550]">
                      <Clock3 className="h-4 w-4" />
                      {rate.days
                        ? <span className="tabular-nums">{`${rate.days} ${isArabic ? 'أيام تقديرياً' : 'estimated days'}`}</span>
                        : isArabic
                          ? 'مدة التوصيل غير متاحة'
                          : 'Delivery estimate unavailable'}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectRate({ ...rate, days: rate.days === null ? '' : String(rate.days) })
                        document.getElementById('rfq')?.scrollIntoView({ behavior: 'smooth' })
                      }}
                      className="mt-5 w-full rounded-xl border border-[#1F7A5E]/30 px-4 py-3 text-sm font-semibold text-[#0F4C3A] transition hover:bg-[#1F7A5E]/5"
                    >
                      {isArabic ? 'اختر هذا الناقل' : 'Choose this carrier'}
                    </button>
                  </motion.article>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {rates && usingFallback && (
          <p className="mt-3 text-xs text-[#4A5550]">
            {isArabic ? 'الأسعار البديلة تقديرية وقد تختلف عن السعر النهائي للناقل.' : 'Fallback prices are estimates and may differ from the carrier’s final quote.'}
          </p>
        )}
      </div>
    </section>
  )
}
