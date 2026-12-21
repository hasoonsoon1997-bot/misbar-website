"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { config } from "@/lib/config";
import { useLanguage } from "./language-provider";

gsap.registerPlugin(ScrollTrigger);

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
      const video = heroRef.current?.querySelector<HTMLVideoElement>("[data-hero-video]");

      media.add("(prefers-reduced-motion: no-preference)", () => {
        if (video) {
          gsap.fromTo(video, { scale: 1.12 }, { scale: 1, duration: 1.4, ease: "power4.out" });
          gsap.to(video, {
            yPercent: 3,
            scale: 1.04,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        const revealItems = gsap.utils.toArray<HTMLElement>("[data-hero-reveal]", heroRef.current);
        gsap.from(revealItems, {
          yPercent: 110,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power4.out",
        });
      });

      media.add("(prefers-reduced-motion: reduce)", () => {
        video?.pause();
      });

      return () => media.revert();
    },
    { scope: heroRef },
  );

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative m-3 min-h-[88vh] overflow-hidden rounded-3xl bg-[#111613] text-white md:m-6"
    >
      <video
        data-hero-video
        aria-hidden="true"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/hero-bg.mp4.mp4" type="video/mp4" />
      </video>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#111613]/95 via-[#111613]/75 to-[#111613]/20 rtl:bg-gradient-to-l"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#111613]/45 via-transparent to-[#111613]/10" />

      <div className="relative z-10 flex min-h-[88vh] flex-col justify-center px-6 pb-32 pt-20 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-3xl">
          <div className="overflow-hidden">
            <p
              data-hero-reveal
              dir="ltr"
              className="inline-flex items-center gap-2 text-[0.65rem] font-semibold tracking-[0.16em] text-[#34D399] sm:text-xs"
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[#34D399]" />
              {badge}
            </p>
          </div>

          <div className="mt-6 overflow-hidden">
            <h1 data-hero-reveal className="max-w-3xl text-balance text-4xl font-semibold leading-[1.13] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
              {title}
              <span className="mt-2 block text-[#A7F3D0]">{titleHighlight}</span>
            </h1>
          </div>

          <div className="mt-6 max-w-2xl overflow-hidden">
            <p data-hero-reveal className="text-pretty text-base leading-8 text-white/75 sm:text-lg">
              {description}
            </p>
          </div>

          <div className="mt-5 max-w-2xl overflow-hidden">
            <p data-hero-reveal className="text-sm font-medium text-white/85">
              <span className="me-2 text-[#34D399]">[{lang === "ar" ? "مسار متخصص" : "SPECIALIZED TRACK"}]</span>
              {lang === "ar"
                ? "قطع غيار السيارات الأصلية وتجميع شحنات الورش"
                : "OEM auto parts & workshop consolidation"}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 overflow-hidden sm:flex-row sm:items-center">
            <div data-hero-reveal className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#calculator"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0F4C3A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1F7A5E]"
              >
                {primaryCta}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                {secondaryCta}
              </a>
            </div>
          </div>

          <p dir="auto" className="mt-6 max-w-2xl text-xs leading-6 text-white/65 sm:text-sm">
            {trust.join("  ·  ")}
          </p>
        </div>
      </div>

      <div
        dir="ltr"
        className="absolute inset-x-6 bottom-5 z-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/20 pt-4 text-[0.6rem] font-medium uppercase tracking-[0.14em] text-white/75 sm:inset-x-10 sm:bottom-7 sm:text-xs md:inset-x-16 lg:inset-x-20"
      >
        <span>DE Hub</span>
        <span aria-hidden="true" className="text-[#34D399]">→</span>
        <span>Consolidation</span>
        <span aria-hidden="true" className="text-[#34D399]">→</span>
        <span>Air Freight</span>
        <span aria-hidden="true" className="text-[#34D399]">→</span>
        <span>GCC</span>
      </div>
    </section>
  );
}
