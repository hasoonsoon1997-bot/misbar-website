"use client";

import { Package, Monitor, ShieldCheck, PackageCheck, Cpu, Cog } from "lucide-react";
import { useLanguage } from "./language-provider";

export function Parts() {
  const { t } = useLanguage();
  const icons = [Package, Monitor, ShieldCheck, PackageCheck, Cpu, Cog];

  return (
    <section id="parts" className="relative overflow-hidden bg-[#FBF9F5] py-24 text-[#111613]">
      {/* إضاءات خلفية */}
      <div className="absolute top-1/2 left-0 h-96 w-96 rounded-full bg-[#1F7A5E]/5 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#1F7A5E]/5 blur-[120px]" />

      <div className="container-x relative z-10">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold text-[#111613] sm:text-4xl">{t.parts.title}</h2>
          <p className="mt-4 text-lg text-[#4A5550]">{t.parts.description}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.parts.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <div
                key={i}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#1F7A5E]/15 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#1F7A5E]/40 hover:shadow-xl"
              >
                {/* تأثير لمعان داخلي */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#1F7A5E]/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                
                <div className="relative z-10">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1F7A5E]/10 text-[#0F4C3A] transition-transform group-hover:scale-110">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-[#111613]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#4A5550]">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
