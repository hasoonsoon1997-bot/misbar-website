"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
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
  const [globeReady, setGlobeReady] = useState(false);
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

      const devicePixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      const size = `${Math.round(bounds.width)}x${Math.round(bounds.height)}x${devicePixelRatio}`;
      if (size === lastSize) return;
      lastSize = size;
      globeRef.current?.destroy();
      globeRef.current = null;
      setGlobeReady(false);
      cancelAnimationFrame(rotationFrameRef.current);
      rotationFrameRef.current = 0;

      try {
        const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
        if (!context) {
          console.warn("WebGL is unavailable; showing the orbital SVG fallback.");
          return;
        }

        const { default: createGlobe } = await import("cobe");
        if (isDestroyed || !isVisible) return;
        if (context.isContextLost()) {
          console.warn("WebGL context was lost before cobe initialization; showing the SVG fallback.");
          return;
        }

        const phi = 0.25 + progressRef.current * 0.72 + dragRef.current.phi;
        const theta = 0.25 + dragRef.current.theta;
        currentRotationRef.current = { phi, theta };
        targetRotationRef.current = { phi, theta };
        const globe = createGlobe(canvas, {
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
        const expectedWidth = Math.floor(bounds.width * devicePixelRatio);
        const expectedHeight = Math.floor(bounds.height * devicePixelRatio);
        if (
          context.isContextLost() ||
          canvas.width !== expectedWidth ||
          canvas.height !== expectedHeight
        ) {
          globe.destroy();
          console.warn("cobe could not initialize WebGL rendering; showing the orbital SVG fallback.");
          return;
        }

        globeRef.current = globe;
        setGlobeReady(true);
      } catch (error) {
        console.error("Orbital globe initialization failed; showing the SVG fallback.", error);
      }
    };

    const scheduleResize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => void createOrResizeGlobe());
    };

    const intersectionObserver =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            isVisible = entry.isIntersecting;
            if (isVisible) {
              lastSize = "";
              scheduleResize();
            } else {
              globeRef.current?.destroy();
              globeRef.current = null;
              setGlobeReady(false);
              cancelAnimationFrame(rotationFrameRef.current);
              rotationFrameRef.current = 0;
              lastSize = "";
            }
          });
    const resizeObserver =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(scheduleResize);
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
    const onContextLost = (event: Event) => {
      event.preventDefault();
      globeRef.current?.destroy();
      globeRef.current = null;
      setGlobeReady(false);
      console.error("Orbital globe WebGL context was lost; showing the SVG fallback.");
    };

    if (intersectionObserver) {
      intersectionObserver.observe(container);
    } else {
      isVisible = true;
      scheduleResize();
    }
    resizeObserver?.observe(container);
    if (!resizeObserver) window.addEventListener("resize", scheduleResize);
    motionPreference.addEventListener("change", onMotionPreferenceChange);
    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("webglcontextlost", onContextLost);

    return () => {
      isDestroyed = true;
      cancelAnimationFrame(resizeFrame);
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", scheduleResize);
      motionPreference.removeEventListener("change", onMotionPreferenceChange);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      cancelAnimationFrame(rotationFrameRef.current);
      rotationFrameRef.current = 0;
      globeRef.current?.destroy();
      globeRef.current = null;
    };
  }, [updateRotationTarget]);

  return (
    <div
      ref={containerRef}
      className="relative h-[280px] w-full touch-pan-y select-none sm:h-[340px] lg:h-[460px]"
      aria-label="Interactive globe showing the Frankfurt to GCC shipping route"
      role="img"
    >
      <OrbitalFallback />
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${
          globeReady ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      />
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

function OrbitalFallback() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 420 340"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id="orbital-fallback-glow">
          <stop stopColor="#10B981" stopOpacity=".2" />
          <stop offset="1" stopColor="#050807" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="210" cy="170" r="155" fill="url(#orbital-fallback-glow)" />
      <circle cx="210" cy="170" r="106" stroke="#10B981" strokeOpacity=".34" />
      <ellipse cx="210" cy="170" rx="106" ry="48" stroke="#10B981" strokeOpacity=".5" />
      <ellipse cx="210" cy="170" rx="48" ry="106" stroke="#10B981" strokeOpacity=".38" />
      <path d="M106 170h208M210 64v212" stroke="#10B981" strokeOpacity=".18" />
      <circle cx="210" cy="170" r="72" stroke="#34D399" strokeOpacity=".2" />
      <path d="M146 133c26 12 48 10 69 1 17-8 39-7 58 2M147 195c22-13 48-13 69-2 22 12 40 11 57 1" stroke="#34D399" strokeOpacity=".58" />
      <path d="M151 167c17-15 33-16 45-4 12 13 27 16 42 5 14-10 28-8 38 3" stroke="#34D399" strokeOpacity=".72" />
      <path d="M146 133 210 170l54-34" stroke="#10B981" strokeDasharray="3 7" strokeOpacity=".75" />
      <circle cx="146" cy="133" r="5" fill="#10B981" />
      <circle cx="210" cy="170" r="5" fill="#10B981" />
      <circle cx="264" cy="136" r="5" fill="#10B981" />
      <circle cx="146" cy="133" r="10" stroke="#34D399" strokeOpacity=".38" />
      <circle cx="210" cy="170" r="10" stroke="#34D399" strokeOpacity=".38" />
      <circle cx="264" cy="136" r="10" stroke="#34D399" strokeOpacity=".38" />
    </svg>
  );
}

export default OrbitalGlobe;
