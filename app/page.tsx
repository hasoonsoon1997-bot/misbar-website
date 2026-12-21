"use client";

import { useState } from 'react'
import { LanguageProvider } from '@/components/misbar/language-provider'
import { useLanguage } from '@/components/misbar/language-provider'
import { Navbar } from '@/components/misbar/navbar'
import { Hero } from '@/components/misbar/hero'
import { Audience } from '@/components/misbar/audience'
import { WhyUs } from '@/components/misbar/why-us'
import { HowItWorks } from '@/components/misbar/how-it-works'
import { Parts } from '@/components/misbar/parts'
import { ShippingInfo } from '@/components/misbar/shipping-info'
import { AdditionalServices } from '@/components/misbar/AdditionalServices'
import { ShippingCalculator } from '@/components/misbar/ShippingCalculator'
import { RfqForm } from '@/components/misbar/rfq-form'
import { Footer } from '@/components/misbar/footer'
import { WhatsAppButton } from '@/components/misbar/whatsapp-button'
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
      <main>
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
        <HowItWorks />
        <Parts />
        <ShippingInfo />
        <AdditionalServices />
        <ShippingCalculator onSelectRate={setSelectedRate} />
        <RfqForm selectedRate={selectedRate} onClearRate={() => setSelectedRate(null)} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default function Page() {
  return (
    <LanguageProvider>
      <HomeContent />
    </LanguageProvider>
  )
}
