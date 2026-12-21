export type ServiceId =
  | 'forwarding'
  | 'consolidation'
  | 'customs'
  | 'cargo'
  | 'returns'
  | 'storage'
  | 'pictures'
  | 'allCleared'

export interface Service {
  id: ServiceId
  titleAr: string
  titleEn: string
  titleDe: string
  descAr: string
  descEn: string
  priceLabelAr: string
  priceLabelEn: string
  priceFrom: number
}

export const services: Service[] = [
  {
    id: 'forwarding',
    titleAr: 'إعادة توجيه الطرود',
    titleEn: 'Forwarding',
    titleDe: 'Weiterleitung',
    descAr: 'استلام طردك في عنواننا الألماني وإرساله إلى وجهتك.',
    descEn: 'Receive your parcel at our German address and forward it to you.',
    priceLabelAr: '4.99 € + الشحن',
    priceLabelEn: '€4.99 + shipping',
    priceFrom: 4.99,
  },
  {
    id: 'consolidation',
    titleAr: 'تجميع الطرود',
    titleEn: 'Consolidation',
    titleDe: 'Konsolidierung',
    descAr: 'نجمع عدة طرود في شحنة واحدة لتوفير تكلفة الشحن.',
    descEn: 'Combine multiple parcels into one shipment to save on shipping.',
    priceLabelAr: '14.99 €',
    priceLabelEn: '€14.99',
    priceFrom: 14.99,
  },
  {
    id: 'customs',
    titleAr: 'التصريح الجمركي',
    titleEn: 'Customs declaration',
    titleDe: 'Zollinhaltserklärung',
    descAr: 'إعداد بيانات محتويات الشحنة للتخليص الجمركي.',
    descEn: 'Preparation of shipment contents details for customs clearance.',
    priceLabelAr: '2.50 €',
    priceLabelEn: '€2.50',
    priceFrom: 2.5,
  },
  {
    id: 'cargo',
    titleAr: 'شحن البضائع حتى 50 كجم',
    titleEn: 'Cargo (up to 50 kg)',
    titleDe: 'Fracht bis 50 kg',
    descAr: 'خدمة شحن للبضائع والطرود التي يصل وزنها إلى 50 كجم.',
    descEn: 'Cargo forwarding for goods and parcels weighing up to 50 kg.',
    priceLabelAr: '12.99 € + الشحن',
    priceLabelEn: '€12.99 + shipping',
    priceFrom: 12.99,
  },
  {
    id: 'returns',
    titleAr: 'إرجاع المشتريات',
    titleEn: 'Returns',
    titleDe: 'Retouren',
    descAr: 'إرجاع مشترياتك إلى المتجر نيابةً عنك.',
    descEn: 'Send your purchases back to the retailer on your behalf.',
    priceLabelAr: '4.99 €',
    priceLabelEn: '€4.99',
    priceFrom: 4.99,
  },
  {
    id: 'storage',
    titleAr: 'التخزين',
    titleEn: 'Storage',
    titleDe: 'Lagerung',
    descAr: 'تخزين مجاني لمدة 14 يومًا، ثم 1.50 € لكل يوم.',
    descEn: 'Free for 14 days, then €1.50 per day.',
    priceLabelAr: 'مجاني 14 يومًا، ثم 1.50 €/يوم',
    priceLabelEn: 'Free for 14 days, then €1.50/day',
    priceFrom: 1.5,
  },
  {
    id: 'pictures',
    titleAr: 'صور المحتويات',
    titleEn: 'Pictures of contents',
    titleDe: 'Fotos der Inhalte',
    descAr: 'صور لمحتويات طردك قبل شحنه.',
    descEn: 'Photos of your parcel contents before it ships.',
    priceLabelAr: '5.99 €',
    priceLabelEn: '€5.99',
    priceFrom: 5.99,
  },
  {
    id: 'allCleared',
    titleAr: 'All Cleared',
    titleEn: 'All Cleared',
    titleDe: 'All Cleared',
    descAr: 'خدمة تخليص تشمل رسمًا ثابتًا ونسبة من الرسوم الجمركية.',
    descEn: 'A clearance service with a fixed fee plus a percentage of the duty.',
    priceLabelAr: '2.50 € + 8% من الرسوم الجمركية',
    priceLabelEn: '€2.50 + 8% of duty',
    priceFrom: 2.5,
  },
]

export const countryRates = {
  SA: {
    processingFee: 8,
    ups: { base: 18, perKg: 9.5, days: '2-3' },
    post: { base: 14, perKg: 7, days: '5-8' },
  },
  AE: {
    processingFee: 6,
    ups: { base: 15, perKg: 9, days: '2-3' },
    post: { base: 12, perKg: 6.5, days: '4-7' },
  },
  KW: {
    processingFee: 7,
    ups: { base: 16, perKg: 9, days: '2-4' },
    post: { base: 13, perKg: 7, days: '5-8' },
  },
  QA: {
    processingFee: 7,
    ups: { base: 16, perKg: 9, days: '2-3' },
    post: { base: 13, perKg: 7, days: '5-8' },
  },
  BH: {
    processingFee: 7,
    ups: { base: 16, perKg: 9, days: '2-4' },
    post: { base: 13, perKg: 7, days: '5-8' },
  },
} as const

export type CountryCode = keyof typeof countryRates
