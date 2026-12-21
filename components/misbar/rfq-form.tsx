"use client";

import { Send, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "./language-provider";

interface SelectedRate {
  carrier: string
  service: string
  priceEur: number
  days: string
}

export function RfqForm({
  selectedRate,
  onClearRate,
}: {
  selectedRate: SelectedRate | null
  onClearRate: () => void
}) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t, lang } = useLanguage();

  // ✅ تم وضع رابط Formspree الخاص بك هنا
  const FORM_ENDPOINT = "https://formspree.io/f/xoeejgbv"; 

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { 'Accept': 'application/json' }
      });
      
      if (response.ok) {
        setIsSubmitted(true);
      } else {
        alert(lang === "ar" ? "حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى." : "There was an error sending your request. Please try again.");
      }
    } catch {
      alert(lang === "ar" ? "تعذر الاتصال بالخادم. يرجى التحقق من اتصالك بالإنترنت." : "Unable to connect. Please check your internet connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section id="rfq" className="relative overflow-hidden border-t border-[#1F7A5E]/15 bg-[#FBF9F5] py-24">
        <div className="container-x relative z-10 flex flex-col items-center justify-center min-h-[400px] text-center">
          <CheckCircle2 className="w-20 h-20 text-green-500 mb-6 animate-bounce" />
          <h2 className="mb-4 text-3xl font-bold text-[#111613]">{t.form.successTitle}</h2>
          <p className="text-lg text-[#4A5550]">{t.form.successText}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="rfq" className="relative overflow-hidden border-t border-[#1F7A5E]/15 bg-[#FBF9F5] py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1F7A5E]/5 blur-[150px]" />

      <div className="container-x relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#111613] sm:text-4xl">{t.form.title}</h2>
            <p className="mt-4 text-lg text-[#4A5550]">{t.form.description}</p>
          </div>

          {!selectedRate && (
            <p className="mb-4 text-center text-sm text-gray-500">
              {lang === "ar"
                ? "اختر ناقلاً من الحاسبة أعلاه للحصول على سعر دقيق"
                : "Select a carrier from the calculator above for an accurate quote."}
            </p>
          )}

          <form onSubmit={handleSubmit} className="rounded-3xl border border-[#1F7A5E]/15 bg-white p-8 shadow-xl shadow-[#0F4C3A]/5 sm:p-10">
            {selectedRate && (
              <div className="mb-6 flex items-start justify-between gap-4 rounded-xl border border-[#1F7A5E]/20 bg-[#1F7A5E]/5 px-4 py-3 text-sm text-[#4A5550]">
                <p>
                  {lang === "ar" ? "الناقل المختار: " : "Selected carrier: "}
                  {selectedRate.carrier} {selectedRate.service} — €{selectedRate.priceEur.toFixed(2)}
                  {selectedRate.days
                    ? ` — ${selectedRate.days} ${lang === "ar" ? "أيام" : "days"}`
                    : ` — ${lang === "ar" ? "مدة التوصيل غير متاحة" : "Delivery estimate unavailable"}`}
                </p>
                <button
                  type="button"
                  onClick={onClearRate}
                  className="shrink-0 text-xs font-semibold text-[#0F4C3A] underline underline-offset-2"
                >
                  {lang === "ar" ? "تغيير" : "Change"}
                </button>
              </div>
            )}
            <input type="hidden" name="selected_carrier" value={selectedRate?.carrier ?? ""} />
            <input type="hidden" name="selected_service" value={selectedRate?.service ?? ""} />
            <input type="hidden" name="selected_price_eur" value={selectedRate?.priceEur ?? ""} />
            <div className="grid gap-6 sm:grid-cols-2">
              
              <div className="sm:col-span-2 flex gap-4 mb-2">
                <label className="flex-1 cursor-pointer">
                  <input type="radio" name="customerType" value="individual" className="peer sr-only" defaultChecked />
                  <div className="rounded-xl border border-[#1F7A5E]/15 bg-[#FBF9F5] px-4 py-3 text-center text-sm font-semibold text-[#4A5550] transition-all peer-checked:border-[#1F7A5E] peer-checked:bg-[#1F7A5E]/5 peer-checked:text-[#0F4C3A] hover:bg-[#F4F5F4]">
                    {t.form.individual}
                  </div>
                </label>
                <label className="flex-1 cursor-pointer">
                  <input type="radio" name="customerType" value="business" className="peer sr-only" />
                  <div className="rounded-xl border border-[#1F7A5E]/15 bg-[#FBF9F5] px-4 py-3 text-center text-sm font-semibold text-[#4A5550] transition-all peer-checked:border-[#1F7A5E] peer-checked:bg-[#1F7A5E]/5 peer-checked:text-[#0F4C3A] hover:bg-[#F4F5F4]">
                    {t.form.workshop}
                  </div>
                </label>
                <span className="sr-only">{t.form.customerType}</span>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#4A5550]">{t.form.name} *</label>
                <input type="text" name="name" required className="w-full rounded-xl border border-[#1F7A5E]/20 bg-[#FBF9F5] px-4 py-3 text-sm text-[#111613] placeholder:text-[#4A5550]/60 transition-all focus:border-[#1F7A5E] focus:outline-none focus:ring-1 focus:ring-[#1F7A5E]" placeholder={t.form.name} />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#4A5550]">{t.form.whatsapp} *</label>
                <input type="tel" name="whatsapp" required className="w-full rounded-xl border border-[#1F7A5E]/20 bg-[#FBF9F5] px-4 py-3 text-left text-sm text-[#111613] placeholder:text-[#4A5550]/60 transition-all focus:border-[#1F7A5E] focus:outline-none focus:ring-1 focus:ring-[#1F7A5E]" placeholder="+491701234567" dir="ltr" />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#4A5550]">
                  {t.form.tracking} *
                  <ShieldCheck className="h-4 w-4 text-[#1F7A5E]" />
                </label>
                <input type="text" name="tracking" required pattern="[A-Za-z0-9-]{8,30}" className="w-full rounded-xl border border-[#1F7A5E]/20 bg-[#FBF9F5] px-4 py-3 font-mono text-sm uppercase tracking-widest text-[#111613] placeholder:text-[#4A5550]/60 transition-all focus:border-[#1F7A5E] focus:outline-none focus:ring-1 focus:ring-[#1F7A5E]" placeholder={t.form.trackingHint} dir="ltr" />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#4A5550]">{t.form.destination} *</label>
                <input type="text" name="destination" required className="w-full rounded-xl border border-[#1F7A5E]/20 bg-[#FBF9F5] px-4 py-3 text-sm text-[#111613] placeholder:text-[#4A5550]/60 transition-all focus:border-[#1F7A5E] focus:outline-none focus:ring-1 focus:ring-[#1F7A5E]" placeholder={t.form.destinationPlaceholder} />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#4A5550]">{t.form.weight} *</label>
                <input type="number" name="weight" required min="0.1" step="0.1" className="w-full rounded-xl border border-[#1F7A5E]/20 bg-[#FBF9F5] px-4 py-3 text-sm text-[#111613] placeholder:text-[#4A5550]/60 transition-all focus:border-[#1F7A5E] focus:outline-none focus:ring-1 focus:ring-[#1F7A5E]" placeholder={t.form.weight} />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-[#4A5550]">{t.form.contents} *</label>
                <input type="text" name="contents" required className="w-full rounded-xl border border-[#1F7A5E]/20 bg-[#FBF9F5] px-4 py-3 text-sm text-[#111613] placeholder:text-[#4A5550]/60 transition-all focus:border-[#1F7A5E] focus:outline-none focus:ring-1 focus:ring-[#1F7A5E]" placeholder={t.form.contentsPlaceholder} />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-[#4A5550]">{t.form.notes}</label>
                <textarea name="notes" rows={3} className="w-full rounded-xl border border-[#1F7A5E]/20 bg-[#FBF9F5] px-4 py-3 text-sm text-[#111613] placeholder:text-[#4A5550]/60 transition-all focus:border-[#1F7A5E] focus:outline-none focus:ring-1 focus:ring-[#1F7A5E]" placeholder={t.form.notesPlaceholder}></textarea>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F4C3A] px-6 py-4 text-lg font-bold text-white transition-colors hover:bg-[#1F7A5E] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? (
                t.form.submitting
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  {t.form.submit}
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
