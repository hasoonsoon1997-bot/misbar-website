"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { config } from "@/lib/config";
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
  const heroRef = useRef<HTMLElement>(null);
  const { lang } = useLanguage();
  const phoneNumber = config.whatsappNumber.replace("+", "");
  const whatsappMessage = encodeURIComponent(
    lang === "ar"
      ? "مرحباً مسبار، لدي استفسار عن الشحن من ألمانيا إلى الخليج."
      : "Hello Misbar, I have a question about forwarding from Germany to the GCC.",
  );

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const revealItems = gsap.utils.toArray<HTMLElement>("[data-hero-reveal]", heroRef.current);
        gsap.from(revealItems, {
          y: 16,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power4.out",
          clearProps: "transform",
        });
      });

      return () => media.revert();
    },
    { scope: heroRef },
  );

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative mx-3 mt-3 flex min-h-[76vh] items-center overflow-hidden rounded-3xl border border-emerald-500/20 bg-[#0B1410] text-[#F4F5F4] md:mx-6"
      dir="rtl"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.18),transparent_50%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.45'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 py-12 sm:px-8 md:px-12 md:py-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div>
            <p
              data-hero-reveal
              dir="ltr"
              className="inline-flex items-center gap-2 text-[0.65rem] font-semibold tracking-[0.16em] text-emerald-300/90 sm:text-xs"
            >
              <span aria-hidden="true" className="size-2 shrink-0 animate-pulse rounded-full bg-[#10B981]" />
              {lang === "ar" ? "FRANKFURT (DE) → GCC FORWARDING HUB" : badge}
            </p>
          </div>

          <div className="mt-6">
            <h1 data-hero-reveal className="max-w-3xl text-balance text-4xl font-bold leading-[1.13] tracking-[-0.045em] text-[#F4F5F4] sm:text-5xl md:text-6xl lg:text-6xl">
              {lang === "ar" ? (
                "مركز ألماني واحد، والخليج كله أقرب."
              ) : (
                <>
                  {title}
                  {titleHighlight && <span className="mt-2 block text-emerald-300">{titleHighlight}</span>}
                </>
              )}
            </h1>
          </div>

          <div className="mt-6 max-w-2xl">
            <p data-hero-reveal className="text-pretty text-base leading-8 text-emerald-50/80 sm:text-lg">
              {lang === "ar"
                ? "اشترِ من المتاجر الأوروبية عبر مركزنا في فرانكفورت، نجمع مشترياتك وننقلها جواً إلى دول الخليج، بفرع متخصص لقطع غيار السيارات OEM وشحنات الورش."
                : description}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div data-hero-reveal className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#calculator"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#10B981] px-6 py-3 text-sm font-semibold text-[#050807] transition-colors hover:bg-emerald-400"
              >
                {primaryCta}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-emerald-500/30 bg-transparent px-6 py-3 text-sm font-semibold text-[#F4F5F4] transition-colors hover:border-emerald-400/60 hover:bg-white/[0.04]"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                {secondaryCta}
              </a>
            </div>
          </div>

          <p dir="rtl" className="mt-6 whitespace-nowrap text-xs leading-6 text-emerald-50/70 sm:text-sm">
            {lang === "ar" ? "السعودية · الإمارات · الكويت · قطر · البحرين · عُمان" : trust.join(" · ")}
          </p>
        </div>

        <div data-hero-reveal className="lg:col-span-5">
          <div className="rounded-2xl border border-emerald-500/25 bg-white/[0.04] p-5 backdrop-blur-md sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-[#F4F5F4]">
                {lang === "ar" ? "معاينة عنوانك الافتراضي" : "Virtual Address Preview"}
              </p>
              <MapPin aria-hidden="true" className="size-5 shrink-0 text-emerald-400" />
            </div>

            <div dir="ltr" className="mt-4 rounded-xl border border-white/10 bg-[#050807]/60 p-4 font-mono text-sm">
              <p className="font-semibold tabular-nums text-emerald-50">
                MISBAR ID · اسمك
              </p>
              <p className="mt-2 tracking-wide text-emerald-50/70">
                FRANKFURT AM MAIN, DE
              </p>
            </div>

            <div dir="ltr" className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] tracking-wider text-emerald-300/90">
              <span className="whitespace-nowrap">DE HUB</span>
              <span aria-hidden="true">→</span>
              <span className="whitespace-nowrap">CONSOLIDATION</span>
              <span aria-hidden="true">→</span>
              <span className="whitespace-nowrap">AIR FREIGHT</span>
              <span aria-hidden="true">→</span>
              <span className="whitespace-nowrap">GCC</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
