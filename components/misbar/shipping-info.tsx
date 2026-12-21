"use client";

import { Package, CreditCard, FileCheck, Truck, Info, MessageCircle } from "lucide-react";
import { config } from "@/lib/config";
import { useLanguage } from "./language-provider";

export function ShippingInfo() {
  const { t } = useLanguage();
  const icons = [CreditCard, CreditCard, FileCheck, Truck];
  const phoneNumber = config.whatsappNumber.replace("+", "");

  return (
    <section id="policies" className="relative overflow-hidden bg-[#F4F5F4] py-24 text-[#111613]">
      {/* إضاءات خلفية */}
      <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-[#1F7A5E]/5 blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-[#1F7A5E]/5 blur-[120px]" />

      <div className="container-x relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="flex items-center justify-center gap-3 text-3xl font-bold text-[#111613] sm:text-4xl">
            <Package className="h-8 w-8 text-[#1F7A5E]" />
            {t.shipping.title}
          </h2>
          <p className="mt-4 text-lg text-[#4A5550]">{t.shipping.description}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {t.shipping.items.map((item, index) => {
            const Icon = icons[index];
            return (
              <div key={item.title} className="rounded-2xl border border-[#1F7A5E]/15 bg-[#FBF9F5] p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="h-6 w-6 text-[#1F7A5E]" />
                  <h3 className="text-xl font-bold text-[#111613]">{item.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-[#4A5550]">{item.text}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#1F7A5E]/20 bg-[#1F7A5E]/5 p-6 sm:flex-row">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-6 w-6 shrink-0 text-[#1F7A5E]" />
            <p className="text-sm text-[#4A5550]">
              <strong className="text-[#111613]">{t.shipping.eyebrow}:</strong> {t.shipping.note}
            </p>
          </div>
          <a href={`https://wa.me/${phoneNumber}`} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0F4C3A] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1F7A5E]">
            <MessageCircle className="w-4 h-4" />
            {t.shipping.contact}
          </a>
        </div>

      </div>
    </section>
  );
}
