'use client'

import { CreditCard, PackageOpen, Search, Send } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useLanguage } from './language-provider'
import { SectionHeading } from './section-heading'

const icons: LucideIcon[] = [Send, Search, CreditCard, PackageOpen]

export function HowItWorks() {
  const { t } = useLanguage()

  return (
    <section id="how" aria-labelledby="how-title" className="relative scroll-mt-20 overflow-hidden bg-[#F4F5F4] py-20 text-[#111613] md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_100%,rgba(31,122,94,0.08),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          id="how-title"
          eyebrow={t.how.eyebrow}
          title={t.how.title}
          description={t.how.description}
          tone="light"
        />

        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <div
            aria-hidden="true"
            className="absolute inset-x-[12.5%] top-8 hidden h-px bg-gradient-to-r from-emerald/0 via-emerald/50 to-emerald/0 md:block"
          />
          {t.how.steps.map((step, i) => {
            const Icon = icons[i]
            return (
              <li key={step.title} className="relative flex flex-col items-center text-center">
                <span className="relative flex size-16 items-center justify-center rounded-2xl border border-[#1F7A5E]/25 bg-white text-[#0F4C3A] shadow-lg shadow-[#0F4C3A]/5">
                  <Icon className="size-7" aria-hidden="true" />
                  <span className="absolute -top-2.5 -end-2.5 flex size-7 items-center justify-center rounded-full bg-[#1F7A5E] font-sans text-sm font-bold text-white">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-6 text-lg font-bold text-[#111613]">{step.title}</h3>
                <p className="mt-2 max-w-xs leading-relaxed text-[#4A5550]">{step.text}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
