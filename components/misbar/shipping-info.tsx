"use client";

import { Package, CreditCard, FileCheck, Truck, Info, MessageCircle } from "lucide-react";
import { config } from "@/lib/config";
import { useLanguage } from "./language-provider";

export function ShippingInfo() {
  const { t } = useLanguage();
  const icons = [CreditCard, CreditCard, FileCheck, Truck];
  const phoneNumber = config.whatsappNumber.replace("+", "");

  return (
    <section id="shipping" className="py-24 bg-[#05121F] relative overflow-hidden">
      {/* إضاءات خلفية */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-[120px]" />

      <div className="container-x relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white sm:text-4xl flex items-center justify-center gap-3">
            <Package className="text-yellow-500 w-8 h-8" />
            {t.shipping.title}
          </h2>
          <p className="mt-4 text-lg text-gray-400">{t.shipping.description}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {t.shipping.items.map((item, index) => {
            const Icon = icons[index];
            return (
              <div key={item.title} className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="text-yellow-500 w-6 h-6" />
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed">{item.text}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 p-6 rounded-2xl border border-yellow-500/30 bg-yellow-500/10 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Info className="text-yellow-500 w-6 h-6 shrink-0 mt-0.5" />
            <p className="text-sm text-gray-200">
              <strong className="text-white">{t.shipping.eyebrow}:</strong> {t.shipping.note}
            </p>
          </div>
          <a href={`https://wa.me/${phoneNumber}`} target="_blank" rel="noopener noreferrer" className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-yellow-500 px-5 py-2.5 text-sm font-bold text-black transition-all hover:bg-yellow-400">
            <MessageCircle className="w-4 h-4" />
            {t.shipping.contact}
          </a>
        </div>

      </div>
    </section>
  );
}
