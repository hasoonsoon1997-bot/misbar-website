"use client";

import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { config } from "@/lib/config";
import { useLanguage } from "./language-provider";

export function Footer() {
  const { t, lang } = useLanguage();
  const phoneNumber = config.whatsappNumber.replace("+", "");
  const quickLinks = [
    { href: "#services", label: t.audience.eyebrow },
    { href: "#how", label: t.how.title },
    { href: "#policies", label: t.shipping.title },
    { href: "#calculator", label: t.form.title },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-[#0F4C3A]/10 bg-[#F4F5F4] pt-16 pb-8 text-[#111613]">
      {/* إضاءة خلفية خفيفة */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#1F7A5E]/5 blur-[120px]" />

      <div className="container-x relative z-10">
        <div className="grid gap-10 md:grid-cols-3">
          
          {/* الشعار والوصف */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#0F4C3A] text-2xl font-bold text-white">
                M
              </span>
              <span className="font-bold text-2xl tracking-wide">{config.brand[lang]}</span>
            </div>
            <p className="mb-6 text-sm leading-relaxed text-[#4A5550]">{t.footer.tagline}</p>
          </div>

          {/* روابط سريعة */}
          <div>
            <h4 className="mb-6 text-lg font-bold text-[#111613]">{t.footer.quickLinks}</h4>
            <ul className="space-y-3 text-sm text-[#4A5550]">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-[#0F4C3A]">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* معلومات الاتصال */}
          <div>
            <h4 className="mb-6 text-lg font-bold text-[#111613]">{t.footer.contact}</h4>
            <ul className="space-y-4 text-sm text-[#4A5550]">
              
              {/* البريد الإلكتروني */}
              <li>
                <a href={`mailto:${config.email}`} className="group flex items-center gap-3 transition-colors hover:text-[#0F4C3A]">
                  <span className="rounded-lg bg-white p-2 transition-colors group-hover:bg-[#1F7A5E]/10">
                    <Mail className="h-5 w-5 text-[#1F7A5E]" />
                  </span>
                  <span dir="ltr">{config.email}</span>
                </a>
              </li>

              {/* رقم الهاتف / الواتساب */}
              <li>
                <a href={`https://wa.me/${phoneNumber}`} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 transition-colors hover:text-[#0F4C3A]">
                  <span className="rounded-lg bg-white p-2 transition-colors group-hover:bg-[#1F7A5E]/10">
                    <Phone className="h-5 w-5 text-[#1F7A5E]" />
                  </span>
                  <span dir="ltr">{config.whatsappNumber}</span>
                </a>
              </li>

              {/* الموقع */}
              <li className="flex items-center gap-3">
                <span className="rounded-lg bg-white p-2">
                  <MapPin className="h-5 w-5 text-[#1F7A5E]" />
                </span>
                <span>{config.location[lang]}</span>
              </li>

            </ul>
          </div>

        </div>

        {/* الحقوق */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#0F4C3A]/10 pt-8 md:flex-row">
          <p className="text-xs text-[#4A5550]">
            {t.footer.legal}
          </p>
          <div className="flex items-center gap-4">
             <a href={`https://wa.me/${phoneNumber}`} target="_blank" rel="noopener noreferrer" aria-label={t.footer.whatsapp} className="text-[#4A5550] transition-colors hover:text-[#1F7A5E]">
                <MessageCircle className="w-5 h-5" />
             </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
