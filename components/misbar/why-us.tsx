"use client";

import { ShieldCheck, Plane, ReceiptText, Cpu, Headphones, PackageCheck } from "lucide-react";
import { useLanguage } from "./language-provider";

export function WhyUs() {
  const { t } = useLanguage();
  const icons = [ShieldCheck, PackageCheck, Plane, ReceiptText, Cpu, Headphones];

  return (
    <section id="why" className="relative overflow-hidden bg-[#FBF9F5] py-24 text-[#111613]">
      {/* إضاءات خلفية */}
      <div className="absolute top-0 right-1/4 h-96 w-96 rounded-full bg-[#1F7A5E]/5 blur-[100px]" />
      <div className="absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-[#1F7A5E]/5 blur-[100px]" />

      <div className="container-x relative z-10">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold text-[#111613] sm:text-4xl">{t.why.title}</h2>
          <p className="mt-4 text-lg text-[#4A5550]">{t.why.description}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.why.items.map((card, i) => {
            const Icon = icons[i];
            return (
              <div
                key={i}
                className="group relative overflow-hidden rounded-3xl border border-[#1F7A5E]/15 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#1F7A5E]/40 hover:shadow-xl"
              >
                {/* تأثير لمعان داخلي */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#1F7A5E]/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                
                <div className="relative z-10">
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1F7A5E]/10 text-[#0F4C3A] transition-transform group-hover:scale-110">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-[#111613]">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-[#4A5550]">{card.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
