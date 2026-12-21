'use client'

import { motion } from 'framer-motion'
import { Camera, FileText, PackageCheck, PackageOpen, RotateCcw, Warehouse } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { services, type ServiceId } from '@/lib/site-config'
import { useLanguage } from './language-provider'

const serviceIcons: Record<Extract<ServiceId, 'consolidation' | 'customs' | 'cargo' | 'returns' | 'storage' | 'pictures'>, LucideIcon> = {
  consolidation: PackageCheck,
  customs: FileText,
  cargo: PackageOpen,
  returns: RotateCcw,
  storage: Warehouse,
  pictures: Camera,
}

const serviceIds = ['consolidation', 'customs', 'cargo', 'returns', 'storage', 'pictures'] as const

export function AdditionalServices() {
  const { lang } = useLanguage()

  return (
    <section className="relative overflow-hidden bg-[#FBF9F5] py-20 text-[#111613] sm:py-24">
      <div className="container-x relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-[#1F7A5E]">
            {lang === 'ar' ? 'خدمات إضافية' : 'Optional extras'}
          </p>
          <h2 className="mt-3 text-3xl font-bold text-[#111613] sm:text-4xl">
            {lang === 'ar' ? 'خدمات إضافية تحتاجها' : 'Additional services you need'}
          </h2>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {serviceIds.map((id, index) => {
            const service = services.find((item) => item.id === id)
            if (!service) return null
            const Icon = serviceIcons[id]

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="rounded-2xl border border-[#1F7A5E]/15 bg-white p-6 transition-colors hover:border-[#1F7A5E]/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#1F7A5E]/10 text-[#0F4C3A]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-bold text-[#0F4C3A]" dir="auto">
                    {lang === 'ar' ? service.priceLabelAr : service.priceLabelEn}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#111613]">
                  {lang === 'ar' ? service.titleAr : service.titleEn}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5550]">
                  {lang === 'ar' ? service.descAr : service.descEn}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
