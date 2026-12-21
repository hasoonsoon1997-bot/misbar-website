export const CARRIERS = [
  { id: 'ups', name: 'UPS' },
  { id: 'dhl', name: 'DHL' },
  { id: 'fedex', name: 'FedEx' },
] as const

export const SERVICE_FEE_EUR = 4.99
export const MARGIN = 0.18

export const COUNTRIES = [
  { code: 'SA', nameAr: 'السعودية', nameEn: 'Saudi Arabia', processingFee: 8 },
  { code: 'AE', nameAr: 'الإمارات', nameEn: 'UAE', processingFee: 6 },
  { code: 'KW', nameAr: 'الكويت', nameEn: 'Kuwait', processingFee: 7 },
  { code: 'QA', nameAr: 'قطر', nameEn: 'Qatar', processingFee: 7 },
  { code: 'BH', nameAr: 'البحرين', nameEn: 'Bahrain', processingFee: 7 },
] as const
