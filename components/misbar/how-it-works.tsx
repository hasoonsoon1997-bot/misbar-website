'use client'

import { CreditCard, PackageOpen, Search, Send } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "./language-provider";
import { SectionHeading } from "./section-heading";
import OrbitalGlobe, { type OrbitalGlobeHandle } from "./OrbitalGlobe";

gsap.registerPlugin(ScrollTrigger);

const icons: LucideIcon[] = [Send, Search, CreditCard, PackageOpen];

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const globeRef = useRef<OrbitalGlobeHandle>(null);
  const [activeStep, setActiveStep] = useState(0);
  const { t, lang } = useLanguage();

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const progress = { value: 0 };
        const trigger = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 1,
          onUpdate(self) {
            progress.value = self.progress;
            globeRef.current?.setProgress(progress.value);
            const nextStep = Math.min(3, Math.floor(progress.value * 4));
            setActiveStep((current) => (current === nextStep ? current : nextStep));
          },
        });

        return () => trigger.kill();
      });
      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="how"
      aria-labelledby="how-title"
      className="relative scroll-mt-20 w-full overflow-x-clip bg-[#F4F5F4] py-8 text-[#F4F5F4] md:py-12"
    >
      <div className="sanctuary-grain relative mx-3 overflow-hidden rounded-3xl border border-emerald-500/20 bg-[#050807] text-[#F4F5F4] md:mx-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_58%_68%_at_24%_42%,rgba(16,185,129,0.16),transparent_70%)]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20 lg:px-12">
          <SectionHeading
            id="how-title"
            eyebrow={t.how.eyebrow}
            title={t.how.title}
            description={t.how.description}
            tone="dark"
          />

          <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:mt-16 lg:grid-cols-12">
            <ol className="relative grid gap-3 sm:grid-cols-2 lg:col-span-7">
              <div aria-hidden="true" className="orbital-rail">
                <span className="orbital-rail__horizontal" />
                <span className="orbital-rail__vertical" />
                <span
                  className="orbital-rail__pulse"
                  style={{ insetInlineStart: `${12.5 + activeStep * 25}%` }}
                />
              </div>
              {t.how.steps.map((step, index) => {
                const Icon = icons[index];
                const isActive = activeStep === index;
                return (
                  <li
                    key={step.title}
                    className={`relative z-10 min-h-48 rounded-2xl border p-5 transition-[border-color,background-color,box-shadow] duration-300 sm:p-6 ${
                      isActive
                        ? "border-emerald-400/70 bg-[#0B1511] shadow-[0_0_34px_rgba(16,185,129,0.13)]"
                        : "border-white/10 bg-[#080D0B]/90"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="font-sans text-sm font-semibold tabular-nums tracking-[0.14em] text-emerald-300/75">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-white/65">{step.text}</p>
                    {index === 3 && (
                      <span className="mt-4 inline-flex rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                        {lang === "ar" ? "مسار قطع OEM وشحنات الورش" : "OEM parts & workshop batches"}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>

            <div className="relative flex min-h-72 items-center justify-center lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 m-auto size-4/5 rounded-full bg-emerald-500/10 blur-3xl"
              />
              <OrbitalGlobe ref={globeRef} activeStep={activeStep} />
              <p className="sr-only">
                {lang === "ar"
                  ? "خط شحن جوي تفاعلي من فرانكفورت إلى الرياض ودبي."
                  : "Interactive air freight route from Frankfurt to Riyadh and Dubai."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
