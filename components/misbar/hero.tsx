"use client";

import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "./language-provider";

export function Hero({
  badge,
  title,
  titleHighlight,
  description,
  primaryCta,
  secondaryCta,
  trust,
}: {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  trust: string[];
}) {
  const { lang } = useLanguage();

  return (
    <section id="top" className="relative overflow-hidden bg-black text-white min-h-[90vh] flex items-center">
      {/* خلفية سينمائية (صورة فاخرة مع حركة تكبير بطيئة) */}
      <div 
        className="absolute inset-0 w-full h-full z-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2070')`,
          animation: 'kenburns 20s ease-in-out infinite alternate'
        }}
      />

      {/* طبقة تعتيم متدرجة */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black z-10" />

      <div className="container-x relative z-20 py-24 sm:py-32 w-full">
        <div className="mx-auto max-w-4xl text-center space-y-8">
          
          <span className="inline-flex items-center gap-2 rounded-full border border-yellow-500/40 bg-black/50 backdrop-blur-md px-5 py-2 text-sm font-medium text-yellow-500 shadow-xl">
            <span className="h-2 w-2 rounded-full bg-yellow-500 animate-pulse" />
            {badge}
          </span>

          <h1 className="text-5xl font-extrabold leading-tight sm:text-6xl lg:text-7xl tracking-tight text-white">
            {title}
            <span className="mt-4 block bg-gradient-to-r from-yellow-500 via-yellow-200 to-yellow-500 bg-clip-text text-transparent drop-shadow-lg">
              {titleHighlight}
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-200 sm:text-xl max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#rfq" className="group relative inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-500 px-8 py-4 text-lg font-bold text-black transition-all hover:bg-yellow-400 hover:scale-105 shadow-[0_0_20px_rgba(245,165,36,0.3)]">
              {primaryCta}
            </a>
            <a href="#how" className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/30 bg-white/10 px-8 py-4 text-lg font-bold text-white backdrop-blur-md transition-all hover:bg-white/20">
              {secondaryCta}
            </a>
          </div>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-sm font-semibold text-yellow-300">
            <span className="h-2 w-2 rounded-full bg-yellow-400" />
            {lang === "ar" ? "تخزين مجاني لمدة 14 يومًا" : "14 days free storage"}
          </div>

          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {trust.map((item, idx) => (
              <div key={idx} className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white backdrop-blur-md">
                <CheckCircle2 className="h-4 w-4 text-yellow-500 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          
        </div>
      </div>

      {/* كود CSS لحركة التكبير السينمائية */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes kenburns {
          0% { transform: scale(1); }
          100% { transform: scale(1.15); }
        }
      `}} />
    </section>
  );
}
