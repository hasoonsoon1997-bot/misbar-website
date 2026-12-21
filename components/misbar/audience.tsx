"use client";

import { Wrench, UserCheck } from "lucide-react";
import { useLanguage } from "./language-provider";

export function Audience() {
  const { t } = useLanguage();

  return (
    <section id="services" className="relative overflow-hidden bg-[#F4F5F4] py-24 text-[#111613]">
      {/* إضاءة خلفية */}
      <div className="absolute top-0 right-1/4 h-96 w-96 rounded-full bg-[#1F7A5E]/5 blur-[120px]" />

      <div className="container-x relative z-10">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold text-[#111613] sm:text-4xl">{t.audience.title}</h2>
          <p className="mt-4 text-lg text-[#4A5550]">{t.audience.description}</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* بطاقة الورش */}
          <div className="group relative overflow-hidden rounded-3xl border border-[#1F7A5E]/15 bg-[#FBF9F5] p-10 transition-all duration-300 hover:-translate-y-1 hover:border-[#1F7A5E]/40 hover:shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-[#1F7A5E]/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative z-10">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1F7A5E]/10 text-[#0F4C3A] transition-transform group-hover:scale-110">
                <Wrench className="h-8 w-8" />
              </div>
              <h3 className="mb-4 text-2xl font-bold text-[#111613]">{t.audience.cards[0].title}</h3>
              <p className="leading-relaxed text-[#4A5550]">{t.audience.cards[0].desc}</p>
              <ul className="mt-6 space-y-3">
                {t.audience.cards[0].points.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-[#4A5550]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1F7A5E]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* بطاقة الأفراد */}
          <div className="group relative overflow-hidden rounded-3xl border border-[#1F7A5E]/15 bg-white p-10 transition-all duration-300 hover:-translate-y-1 hover:border-[#1F7A5E]/40 hover:shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-[#1F7A5E]/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative z-10">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1F7A5E]/10 text-[#0F4C3A] transition-transform group-hover:scale-110">
                <UserCheck className="h-8 w-8" />
              </div>
              <h3 className="mb-4 text-2xl font-bold text-[#111613]">{t.audience.cards[1].title}</h3>
              <p className="leading-relaxed text-[#4A5550]">{t.audience.cards[1].desc}</p>
              <ul className="mt-6 space-y-3">
                {t.audience.cards[1].points.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-[#4A5550]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1F7A5E]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
