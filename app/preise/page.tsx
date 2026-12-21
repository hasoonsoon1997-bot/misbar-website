import type { Metadata } from 'next'
import { PricingPage } from '@/components/misbar/PricingPage'

export const metadata: Metadata = {
  title: 'Prices & Fees',
  description: 'Transparent package forwarding, shipping and service fees from Germany to the Gulf.',
  alternates: { canonical: 'https://misbar.de/preise' },
}

export default function PreisePage() {
  return <PricingPage />
}
