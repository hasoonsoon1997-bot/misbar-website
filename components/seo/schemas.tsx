const organization = {
    "@type": "Organization",
    "name": "Misbar",
    "alternateName": "مسبار",
    "url": "https://misbar.de",
    "description": "Package forwarding from Germany to the GCC",
    "address": { "@type": "PostalAddress", "addressLocality": "Frankfurt", "addressCountry": "DE" },
    "areaServed": ["Germany", "Saudi Arabia", "UAE", "Kuwait", "Qatar", "Bahrain"],
  };

export function OrganizationSchema() {
  const data = {
    "@context": "https://schema.org",
    ...organization,
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function ServiceSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Package Forwarding",
    "provider": organization,
    "areaServed": ["Saudi Arabia", "UAE", "Kuwait", "Qatar", "Bahrain"],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function FAQPageSchema() {
  const faqs = [
    { question: "كيف أحصل على عنوان ألماني؟", answer: "بعد التسجيل نمنحك عنواناً في فرانكفورت تستخدمه في كل المتاجر." },
    { question: "كم تكلفة الشحن إلى السعودية؟", answer: "تبدأ من 9.5 يورو لكل كجم + 15 يورو رسوم تجهيز." },
    { question: "هل تجمعون عدة طرود؟", answer: "نعم، نجمع كل الطرود في صندوق واحد لتوفير الشحن." },
    { question: "كم تستغرق مدة التوصيل؟", answer: "3 إلى 5 أيام عمل عبر الشحن الجوي." },
  ];
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question", "name": faq.question,
      "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
    }))
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
