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
      <section id="rfq" className="border-t border-yellow-500/20 bg-slate-900/40 py-24 relative overflow-hidden">
        <div className="container-x relative z-10 flex flex-col items-center justify-center min-h-[400px] text-center">
          <CheckCircle2 className="w-20 h-20 text-green-500 mb-6 animate-bounce" />
          <h2 className="text-3xl font-bold text-white mb-4">{t.form.successTitle}</h2>
          <p className="text-gray-400 text-lg">{t.form.successText}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="rfq" className="border-t border-yellow-500/20 bg-slate-900/40 py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container-x relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{t.form.title}</h2>
            <p className="mt-4 text-lg text-gray-400">{t.form.description}</p>
          </div>

          {!selectedRate && (
            <p className="mb-4 text-center text-sm text-gray-500">
              {lang === "ar"
                ? "اختر ناقلاً من الحاسبة أعلاه للحصول على سعر دقيق"
                : "Select a carrier from the calculator above for an accurate quote."}
            </p>
          )}

          <form onSubmit={handleSubmit} className="p-8 sm:p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl">
            {selectedRate && (
              <div className="mb-6 flex items-start justify-between gap-4 rounded-xl border border-yellow-500/30 bg-yellow-500/10 px-4 py-3 text-sm text-yellow-100">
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
                  className="shrink-0 text-xs font-semibold text-yellow-400 underline underline-offset-2"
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
                  <div className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-center text-sm font-semibold text-gray-400 transition-all peer-checked:border-yellow-500 peer-checked:bg-yellow-500/10 peer-checked:text-yellow-500 hover:bg-black/40">
                    {t.form.individual}
                  </div>
                </label>
                <label className="flex-1 cursor-pointer">
                  <input type="radio" name="customerType" value="business" className="peer sr-only" />
                  <div className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-center text-sm font-semibold text-gray-400 transition-all peer-checked:border-yellow-500 peer-checked:bg-yellow-500/10 peer-checked:text-yellow-500 hover:bg-black/40">
                    {t.form.workshop}
                  </div>
                </label>
                <span className="sr-only">{t.form.customerType}</span>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-300">{t.form.name} *</label>
                <input type="text" name="name" required className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-yellow-500 focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all" placeholder={t.form.name} />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-300">{t.form.whatsapp} *</label>
                <input type="tel" name="whatsapp" required className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-yellow-500 focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all text-left" placeholder="+491701234567" dir="ltr" />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-gray-300 flex items-center gap-2">
                  {t.form.tracking} *
                  <ShieldCheck className="w-4 h-4 text-yellow-500" />
                </label>
                <input type="text" name="tracking" required pattern="[A-Za-z0-9-]{8,30}" className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-yellow-500 focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all font-mono tracking-widest uppercase" placeholder={t.form.trackingHint} dir="ltr" />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-300">{t.form.destination} *</label>
                <input type="text" name="destination" required className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-yellow-500 focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all" placeholder={t.form.destinationPlaceholder} />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-300">{t.form.weight} *</label>
                <input type="number" name="weight" required min="0.1" step="0.1" className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-yellow-500 focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all" placeholder={t.form.weight} />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-gray-300">{t.form.contents} *</label>
                <input type="text" name="contents" required className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-yellow-500 focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all" placeholder={t.form.contentsPlaceholder} />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-gray-300">{t.form.notes}</label>
                <textarea name="notes" rows={3} className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-yellow-500 focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all" placeholder={t.form.notesPlaceholder}></textarea>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="mt-8 w-full flex items-center justify-center gap-2 rounded-xl bg-yellow-500 px-6 py-4 text-lg font-bold text-black transition-all hover:bg-yellow-400 hover:scale-[1.02] shadow-[0_0_20px_rgba(245,165,36,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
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
