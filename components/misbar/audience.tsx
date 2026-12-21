"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, UserCheck, Wrench } from "lucide-react";
import { useLanguage } from "./language-provider";

gsap.registerPlugin(ScrollTrigger);

export function Audience() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t, dir } = useLanguage();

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
      id="services"
      className="relative w-full overflow-x-clip bg-[#F4F5F4] py-24 text-[#111613]"
      dir={dir}
    >
      <div aria-hidden="true" className="absolute right-1/4 top-0 h-96 w-96 rounded-full bg-[#1F7A5E]/5 blur-[120px]" />

      <div className="container-x relative z-10">
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <h2 className="text-3xl font-bold text-[#111613] sm:text-4xl">{t.audience.title}</h2>
          <p className="mt-4 text-lg text-[#4A5550]">{t.audience.description}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {t.audience.cards.map((card, index) => {
            const Icon = index === 0 ? Wrench : UserCheck;
            return (
              <article
                key={card.tag}
                data-reveal-card
                className="architectural-spotlight group relative overflow-hidden rounded-3xl border border-[#DCE2DE] bg-white p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[#0F4C3A] hover:shadow-xl md:p-7"
              >
                <div className="relative z-10">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-[#E6EFEA] text-[#0F4C3A] transition-transform duration-300 group-hover:scale-105">
                      <Icon aria-hidden="true" className="size-6" />
                    </div>
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-bold tracking-[0.12em] ${
                        card.tag === "B2B"
                          ? "border-emerald-500/20 bg-[#0F4C3A] text-white"
                          : "border-[#DCE2DE] bg-white text-[#111613]"
                      }`}
                    >
                      {card.tag}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#111613]">{card.title}</h3>
                  <p className="mt-4 leading-relaxed text-[#4A5550]">{card.desc}</p>

                  <ul className="mt-4 space-y-2.5 text-right">
                    {card.points.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-6 text-[#4A5550]">
                        <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#34D399]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
