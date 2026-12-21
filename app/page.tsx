"use client";

import { useState } from 'react'
import { useLanguage } from '@/components/misbar/language-provider'
import { Navbar } from '@/components/misbar/navbar'
import { Hero } from '@/components/misbar/hero'
import { Audience } from '@/components/misbar/audience'
import { WhyUs } from '@/components/misbar/why-us'
import { Parts } from '@/components/misbar/parts'
import { ShippingInfo } from '@/components/misbar/shipping-info'
import { AdditionalServices } from '@/components/misbar/AdditionalServices'
import { OrbitalGlobeSection } from '@/components/misbar/OrbitalGlobeSection'
import { ShippingCalculator } from '@/components/misbar/ShippingCalculator'
import { RfqForm } from '@/components/misbar/rfq-form'
import { Footer } from '@/components/misbar/footer'
import { FAQPageSchema, ServiceSchema } from '@/components/seo/schemas'

function HomeContent() {
  const { t } = useLanguage()
  const [selectedRate, setSelectedRate] = useState<{
    carrier: string
    service: string
    priceEur: number
    days: string
  } | null>(null)

  return (
    <>
      {/* SEO Schemas for AI & Google */}
      <FAQPageSchema />
      <ServiceSchema />

      <Navbar />
      <main className="w-full overflow-x-clip">
        <Hero
          badge={t.hero.badge}
          title={t.hero.title}
          titleHighlight={t.hero.subtitle}
          description={t.hero.description}
          primaryCta={t.hero.primaryCta}
          secondaryCta={t.hero.secondaryCta}
          trust={t.hero.trust}
        />
        <Audience />
        <WhyUs />
        <Parts />
        <ShippingInfo />
        <AdditionalServices />
        <OrbitalGlobeSection />
        <ShippingCalculator onSelectRate={setSelectedRate} />
        <RfqForm selectedRate={selectedRate} onClearRate={() => setSelectedRate(null)} />
      </main>
      <Footer />
    </>
  )
}

export default function Page() {
  return <HomeContent />
}
