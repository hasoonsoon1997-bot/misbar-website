'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, BadgeEuro, Box, Clock3, ShieldCheck, Truck } from 'lucide-react'
import { countryRates, services, type CountryCode } from '@/lib/site-config'
import { useLanguage } from './language-provider'
import { Navbar } from './navbar'
import { Footer } from './footer'
import { WhatsAppButton } from './whatsapp-button'

const countryNames: Record<CountryCode, { ar: string; en: string }> = {
  SA: { ar: 'السعودية', en: 'Saudi Arabia' },
  AE: { ar: 'الإمارات', en: 'United Arab Emirates' },
  KW: { ar: 'الكويت', en: 'Kuwait' },
  QA: { ar: 'قطر', en: 'Qatar' },
  BH: { ar: 'البحرين', en: 'Bahrain' },
}

const faqs = {
  ar: [
    {
      question: 'هل الأسعار تشمل ضريبة القيمة المضافة؟',
      answer: 'الأسعار المعروضة باليورو هي رسوم خدمات مسبار والشحن المحددة. قد تُضاف ضريبة القيمة المضافة أو الرسوم الجمركية في بلد الوجهة وفقًا للأنظمة المحلية، وهي غير مشمولة ما لم يُذكر خلاف ذلك.',
    },
    {
      question: 'هل توجد رسوم مخفية؟',
      answer: 'لا. رسوم الخدمة والشحن موضحة في هذه الصفحة. أي رسوم جمركية أو ضرائب تفرضها سلطات بلد الوجهة تكون منفصلة وتعتمد على الشحنة والأنظمة المحلية.',
    },
    {
      question: 'هل يُحتسب الوزن الفعلي أم الحجمي؟',
      answer: 'قد تعتمد شركة الشحن الوزن الفعلي أو الوزن الحجمي، أيهما أعلى. ويتحدد الوزن الحجمي بحسب أبعاد الطرد؛ لذلك قد يختلف السعر النهائي عن التقدير الأولي.',
    },
    {
      question: 'ماذا يحدث إذا فُقد الطرد؟',
      answer: 'نساعدك في فتح تحقيق مع شركة الشحن ومتابعة حالة الطرد. وتخضع أي تعويضات لشروط الناقل وتغطية الشحنة والأنظمة المعمول بها.',
    },
  ],
  en: [
    {
      question: 'Do prices include VAT?',
      answer: 'Prices shown in euros cover the listed Misbar services and shipping charges. VAT or customs duties may be charged in the destination country under local rules and are not included unless stated.',
    },
    {
      question: 'Are there any hidden fees?',
      answer: 'No. Service and shipping charges are listed on this page. Any customs duties or taxes imposed by destination authorities are separate and depend on the shipment and local rules.',
    },
    {
      question: 'Is actual or volumetric weight used?',
      answer: 'The carrier may charge using actual or volumetric weight, whichever is higher. Volumetric weight depends on parcel dimensions, so the final price may differ from an initial estimate.',
    },
    {
      question: 'What happens if my parcel is lost?',
      answer: 'We can help open an investigation with the carrier and follow up on the parcel. Any compensation is subject to the carrier’s terms, shipment coverage and applicable rules.',
    },
  ],
}

export function PricingPage() {
  const { lang } = useLanguage()
  const isArabic = lang === 'ar'
  const Arrow = isArabic ? ArrowLeft : ArrowRight
  const countryCodes = Object.keys(countryRates) as CountryCode[]

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#05121F] text-white">
        <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#0B1F3A] to-[#05121F] pb-16 pt-36 sm:pb-20 sm:pt-40">
          <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-yellow-500/10 blur-[120px]" />
          <div className="container-x relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-sm font-medium text-yellow-400">
                <BadgeEuro className="h-4 w-4" />
                {isArabic ? 'Preise & Gebühren' : 'Clear pricing'}
              </span>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">
                {isArabic ? 'الأسعار والرسوم' : 'Prices & Fees'}
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-300 sm:text-xl">
                {isArabic ? 'شفافة. عادلة. بدون تكاليف مخفية.' : 'Transparent. Fair. No hidden costs.'}
              </p>
              <Link
                href="/"
                className="mt-8 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-yellow-500/50 hover:text-yellow-400"
              >
                <Arrow className="h-4 w-4" />
                {isArabic ? 'العودة إلى الصفحة الرئيسية' : 'Back to homepage'}
              </Link>
            </motion.div>
          </div>
        </section>

        <section className="container-x py-20 sm:py-24">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-yellow-500">
              {isArabic ? 'رسوم الخدمات' : 'Service fees'}
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              {isArabic ? 'اختر الخدمات التي تناسبك' : 'Choose the services you need'}
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-yellow-500/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-yellow-500/10 text-yellow-500">
                    <Box className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-yellow-500/25 bg-yellow-500/10 px-3 py-1 text-xs font-bold text-yellow-400" dir="ltr">
                    {isArabic ? `ابتداءً من €${service.priceFrom.toFixed(2)}` : `From €${service.priceFrom.toFixed(2)}`}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{isArabic ? service.titleAr : service.titleEn}</h3>
                <p className="mt-2 min-h-12 text-sm leading-relaxed text-gray-400">
                  {isArabic ? service.descAr : service.descEn}
                </p>
                <p className="mt-5 border-t border-white/10 pt-4 text-sm font-semibold text-yellow-400" dir="auto">
                  {isArabic ? service.priceLabelAr : service.priceLabelEn}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="border-y border-white/10 bg-white/[0.02] py-20 sm:py-24">
          <div className="container-x">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-yellow-500">
                {isArabic ? 'أسعار التوصيل' : 'Delivery rates'}
              </p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                {isArabic ? 'الشحن حسب البلد والناقل' : 'Shipping by country and carrier'}
              </h2>
              <p className="mt-4 text-gray-400">
                {isArabic ? 'الأسعار باليورو. تكلفة الشحن = السعر الأساسي + سعر الكيلو لكل كجم.' : 'Rates in EUR. Shipping cost = base rate + per-kg rate for each kg.'}
              </p>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[760px] border-collapse text-start">
                <thead className="bg-white/[0.06] text-sm text-gray-300">
                  <tr>
                    <th className="px-5 py-4 font-semibold">{isArabic ? 'الوجهة' : 'Destination'}</th>
                    <th className="px-5 py-4 font-semibold">{isArabic ? 'رسوم المعالجة' : 'Processing fee'}</th>
                    <th className="px-5 py-4 font-semibold">UPS</th>
                    <th className="px-5 py-4 font-semibold">{isArabic ? 'البريد' : 'Post'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {countryCodes.map((code) => {
                    const rate = countryRates[code]
                    return (
                      <tr key={code} className="transition-colors hover:bg-white/[0.03]">
                        <th scope="row" className="px-5 py-5 font-semibold text-white">
                          {countryNames[code][lang]} <span className="ms-1 text-gray-500">({code})</span>
                        </th>
                        <td className="px-5 py-5 text-yellow-400">€{rate.processingFee.toFixed(2)}</td>
                        <td className="px-5 py-5">
                          <span className="block font-semibold text-white">€{rate.ups.base.toFixed(2)} + €{rate.ups.perKg.toFixed(2)}/kg</span>
                          <span className="mt-1 flex items-center gap-1 text-xs text-gray-400"><Truck className="h-3.5 w-3.5" />{rate.ups.days} {isArabic ? 'أيام' : 'days'}</span>
                        </td>
                        <td className="px-5 py-5">
                          <span className="block font-semibold text-white">€{rate.post.base.toFixed(2)} + €{rate.post.perKg.toFixed(2)}/kg</span>
                          <span className="mt-1 flex items-center gap-1 text-xs text-gray-400"><Clock3 className="h-3.5 w-3.5" />{rate.post.days} {isArabic ? 'أيام' : 'days'}</span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-5 flex items-start gap-2 text-sm leading-relaxed text-gray-400">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-yellow-500" />
              {isArabic
                ? 'قد تُضاف رسوم الجمارك والضرائب المحلية حسب بلد الوجهة. يُحتسب الشحن وفق الوزن المعتمد من الناقل.'
                : 'Customs duties and local taxes may apply depending on destination. Shipping is charged using the carrier’s applicable weight.'}
            </p>
          </div>
        </section>

        <section className="container-x py-20 sm:py-24">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-yellow-500">
              {isArabic ? 'أسئلة شائعة' : 'FAQ'}
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              {isArabic ? 'إجابات على أسئلتك' : 'Answers to your questions'}
            </h2>
          </div>
          <div className="mx-auto grid max-w-4xl gap-4">
            {faqs[lang].map((faq, index) => (
              <motion.article
                key={faq.question}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7"
              >
                <h3 className="text-lg font-bold text-white">{faq.question}</h3>
                <p className="mt-3 leading-relaxed text-gray-400">{faq.answer}</p>
              </motion.article>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/" className="inline-flex items-center gap-2 font-semibold text-yellow-400 transition-colors hover:text-yellow-300">
              {isArabic ? 'العودة إلى الصفحة الرئيسية' : 'Return to homepage'}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
