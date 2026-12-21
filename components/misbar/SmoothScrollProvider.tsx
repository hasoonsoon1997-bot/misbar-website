"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import type { ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.ticker.lagSmoothing(0);
      const lenis = new Lenis({ autoRaf: false });
      const updateScroll = () => ScrollTrigger.update();
      const updateLenis = (time: number) => lenis.raf(time * 1000);

      lenis.on("scroll", updateScroll);
      gsap.ticker.add(updateLenis);

      return () => {
        gsap.ticker.remove(updateLenis);
        lenis.off("scroll", updateScroll);
        lenis.destroy();
      };
    });

    return () => media.revert();
  });

  return children;
}
