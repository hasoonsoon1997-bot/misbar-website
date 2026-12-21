"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, Headphones, PackageCheck, Plane, ReceiptText, ShieldCheck } from "lucide-react";
import { useLanguage } from "./language-provider";

gsap.registerPlugin(ScrollTrigger);

export function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t, dir } = useLanguage();
  const icons = [ShieldCheck, PackageCheck, Plane, ReceiptText, Cpu, Headphones];

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-reveal-card]", sectionRef.current);
        gsap.from(cards, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });
      });

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="why"
      className="w-full overflow-x-clip bg-[#FBF9F5] py-24 text-[#111613]"
      dir={dir}
    >
      <div className="container-x relative z-10">
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <h2 className="text-3xl font-bold text-[#111613] sm:text-4xl">{t.why.title}</h2>
          <p className="mt-4 text-lg text-[#4A5550]">{t.why.description}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {t.why.items.map((card, index) => {
            const Icon = icons[index];
            const isLeadCard = index === 1;
            const number = String(index + 1).padStart(2, "0");

            return (
              <article
                key={card.title}
                data-reveal-card
                onPointerMove={(event) => {
                  const bounds = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
                  event.currentTarget.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
                }}
                className={`architectural-spotlight group relative w-full min-w-0 overflow-hidden rounded-3xl border p-7 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8 ${
                  isLeadCard
                    ? "border-[#0F4C3A] bg-[#0F4C3A] text-white"
                    : "border-[#DCE2DE] bg-white text-[#111613] hover:border-[#0F4C3A]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute end-6 top-5 z-10 font-sans text-5xl font-semibold tabular-nums tracking-tight ${
                    isLeadCard ? "text-white/15" : "text-[#0F4C3A]/10"
                  }`}
                >
                  {number}
                </span>

                <div className="relative z-10 flex h-full flex-col sm:flex-row sm:items-end sm:justify-between sm:gap-8">
                  <div>
                    <div className="mb-6 inline-flex size-14 items-center justify-center rounded-2xl bg-[#E6EFEA] text-[#0F4C3A] transition-transform duration-300 group-hover:scale-105">
                      <Icon aria-hidden="true" className="size-7" />
                    </div>
                    <h3 className={`text-xl font-bold ${isLeadCard ? "text-white" : "text-[#111613]"}`}>
                      {card.title}
                    </h3>
                    <p className={`mt-3 max-w-xl text-sm leading-relaxed ${isLeadCard ? "text-white/80" : "text-[#4A5550]"}`}>
                      {card.text}
                    </p>
                  </div>

                  {isLeadCard && (
                    <span className="mt-6 inline-flex w-fit shrink-0 items-center rounded-full bg-[#34D399] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0F4C3A] sm:mb-1 sm:mt-0">
                      {t.why.eyebrow}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
