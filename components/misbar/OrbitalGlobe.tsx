"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from "react";
import type { Globe } from "cobe";

export interface OrbitalGlobeHandle {
  setProgress: (progress: number) => void;
}

interface OrbitalGlobeProps {
  activeStep: number;
}

const OrbitalGlobe = forwardRef<OrbitalGlobeHandle, OrbitalGlobeProps>(function OrbitalGlobe(
  { activeStep },
  ref,
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(activeStep / 3);
  const dragRef = useRef({ phi: 0, theta: 0 });
  const globeRef = useRef<Globe | null>(null);
  const currentRotationRef = useRef({ phi: 0.25, theta: 0.25 });
  const targetRotationRef = useRef({ phi: 0.25, theta: 0.25 });
  const rotationFrameRef = useRef(0);
  const reducedMotionRef = useRef(false);

  const scheduleRotation = useCallback(() => {
    if (reducedMotionRef.current || rotationFrameRef.current) return;
    rotationFrameRef.current = requestAnimationFrame(() => {
      rotationFrameRef.current = 0;
      const globe = globeRef.current;
      if (!globe || reducedMotionRef.current) return;

      const current = currentRotationRef.current;
      const target = targetRotationRef.current;
      current.phi += (target.phi - current.phi) * 0.16;
      current.theta += (target.theta - current.theta) * 0.16;
      globe.update({ phi: current.phi, theta: current.theta });

      if (Math.abs(target.phi - current.phi) > 0.001 || Math.abs(target.theta - current.theta) > 0.001) {
        scheduleRotation();
      }
    });
  }, []);

  const updateRotationTarget = useCallback(() => {
    targetRotationRef.current = {
      phi: 0.25 + progressRef.current * 0.72 + dragRef.current.phi,
      theta: 0.25 + dragRef.current.theta,
    };
    scheduleRotation();
  }, [scheduleRotation]);

  useImperativeHandle(
    ref,
    () => ({
      setProgress(progress) {
        progressRef.current = Math.max(0, Math.min(1, progress));
        updateRotationTarget();
      },
    }),
    [updateRotationTarget],
  );

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let isVisible = false;
    let isDestroyed = false;
    let lastSize = "";
    let resizeFrame = 0;
    let pointerStart: { x: number; y: number } | null = null;
    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const createOrResizeGlobe = async () => {
      if (!isVisible || isDestroyed) return;
      const bounds = container.getBoundingClientRect();
      if (bounds.width < 1 || bounds.height < 1) return;

      const size = `${Math.round(bounds.width)}x${Math.round(bounds.height)}x${window.devicePixelRatio}`;
      if (size === lastSize) return;
      lastSize = size;
      globeRef.current?.destroy();
      globeRef.current = null;
      cancelAnimationFrame(rotationFrameRef.current);
      rotationFrameRef.current = 0;

      const { default: createGlobe } = await import("cobe");
      if (isDestroyed || !isVisible) return;

      const devicePixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      const phi = 0.25 + progressRef.current * 0.72 + dragRef.current.phi;
      const theta = 0.25 + dragRef.current.theta;
      currentRotationRef.current = { phi, theta };
      targetRotationRef.current = { phi, theta };
      globeRef.current = createGlobe(canvas, {
        width: bounds.width,
        height: bounds.height,
        devicePixelRatio,
        phi,
        theta,
        dark: 1,
        diffuse: 1.15,
        mapSamples: 16000,
        mapBrightness: 5,
        baseColor: [0.015, 0.035, 0.027],
        markerColor: [0.06, 0.72, 0.5],
        glowColor: [0.06, 0.72, 0.5],
        markers: [
          { location: [50.1109, 8.6821], size: 0.09 },
          { location: [24.7136, 46.6753], size: 0.08 },
          { location: [25.2048, 55.2708], size: 0.08 },
        ],
      });
    };

    const scheduleResize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => void createOrResizeGlobe());
    };

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) {
        lastSize = "";
        scheduleResize();
      } else {
        globeRef.current?.destroy();
        globeRef.current = null;
        cancelAnimationFrame(rotationFrameRef.current);
        rotationFrameRef.current = 0;
        lastSize = "";
      }
    });
    const resizeObserver = new ResizeObserver(scheduleResize);
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
      if (event.matches) {
        cancelAnimationFrame(rotationFrameRef.current);
        rotationFrameRef.current = 0;
      } else {
        updateRotationTarget();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (reducedMotionRef.current || event.button !== 0) return;
      pointerStart = { x: event.clientX, y: event.clientY };
      container.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!pointerStart || reducedMotionRef.current) return;
      dragRef.current.phi += (event.clientX - pointerStart.x) * 0.006;
      dragRef.current.theta = Math.max(
        -0.22,
        Math.min(0.22, dragRef.current.theta + (event.clientY - pointerStart.y) * 0.003),
      );
      pointerStart = { x: event.clientX, y: event.clientY };
      updateRotationTarget();
    };
    const onPointerUp = () => {
      pointerStart = null;
    };

    intersectionObserver.observe(container);
    resizeObserver.observe(container);
    motionPreference.addEventListener("change", onMotionPreferenceChange);
    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointercancel", onPointerUp);

    return () => {
      isDestroyed = true;
      cancelAnimationFrame(resizeFrame);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      motionPreference.removeEventListener("change", onMotionPreferenceChange);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointercancel", onPointerUp);
      cancelAnimationFrame(rotationFrameRef.current);
      rotationFrameRef.current = 0;
      globeRef.current?.destroy();
      globeRef.current = null;
    };
  }, [updateRotationTarget]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto aspect-square w-full max-w-[34rem] touch-pan-y select-none"
      aria-label="Interactive globe showing the Frankfurt to GCC shipping route"
      role="img"
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_46%,transparent_46%,rgba(5,8,7,0.2)_73%,#050807_100%)]"
      />
      <span className="absolute end-[21%] top-[23%] rounded-full border border-emerald-400/20 bg-[#050807]/75 px-2.5 py-1 text-[0.6rem] font-medium tracking-wide text-emerald-100/80 backdrop-blur-sm" dir="ltr">
        FRANKFURT
      </span>
      <span className="absolute bottom-[26%] start-[15%] rounded-full border border-emerald-400/20 bg-[#050807]/75 px-2.5 py-1 text-[0.6rem] font-medium tracking-wide text-emerald-100/80 backdrop-blur-sm" dir="ltr">
        GCC
      </span>
    </div>
  );
});

export default OrbitalGlobe;
