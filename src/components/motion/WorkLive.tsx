"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { PhonePreview } from "@/components/ui/PhonePreview";
import type { Lang } from "@/content/types";
import { useMotionPaused } from "@/lib/motionPause";

/**
 * The live pictures of "Proyectos": each project shows itself working.
 * Alli: her site scrolls by inside the browser. D'Kolor: the before/after
 * slider you can drag, as on their site. The finance app: its screens change.
 * Loops pause off screen, on hover or focus and with their button; reduced
 * motion shows still pictures (the slider still works by hand).
 */

const RM = "(prefers-reduced-motion: reduce)";
const subRM = (cb: () => void) => {
  const mq = window.matchMedia(RM);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useReduced = () => useSyncExternalStore(subRM, () => window.matchMedia(RM).matches, () => false);

function useOnScreen<T extends Element>() {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, on] as const;
}

function Browser({ children }: { children: ReactNode }) {
  return (
    <figure className="relative overflow-hidden rounded-xl bg-bg shadow-[0_30px_60px_-30px_rgb(24_37_68/0.45)] ring-1 ring-border">
      <div className="flex h-7 items-center gap-1.5 border-b border-border bg-surface px-3 sm:h-8" aria-hidden="true">
        <span className="size-2 rounded-full bg-border" />
        <span className="size-2 rounded-full bg-border" />
        <span className="size-2 rounded-full bg-border" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">{children}</div>
    </figure>
  );
}

/** Alli: a strip of her site's screens glides by, holding on each one. */
export function ScrollingSite({
  lang,
  strip,
  frames,
  phone,
  alts,
}: {
  lang: Lang;
  strip: string;
  frames: number;
  phone: string;
  alts: string[];
}) {
  const reduced = useReduced();
  const [box, on] = useOnScreen<HTMLDivElement>();
  const img = useRef<HTMLImageElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const paused = useMotionPaused();
  const [hold, setHold] = useState(false);

  useEffect(() => {
    if (reduced || !img.current) return;
    const t = gsap.timeline({ repeat: -1, paused: true });
    for (let k = 1; k <= frames; k++) {
      const last = k === frames;
      t.to(img.current, {
        yPercent: last ? 0 : -(100 / frames) * k,
        duration: last ? 1.2 : 0.9,
        ease: "power3.inOut",
        delay: 1.6,
      });
    }
    tl.current = t;
    return () => {
      t.kill();
      tl.current = null;
    };
  }, [reduced, frames]);

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    if (on && !paused && !hold) t.play();
    else t.pause();
  }, [on, paused, hold, reduced]);

  return (
    <div ref={box} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="relative pr-10 pb-10 sm:pr-16">
        <Browser>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={img} src={strip} alt={alts[0]} loading="lazy" className="block w-full will-change-transform" />
        </Browser>
        <div className="absolute right-0 bottom-0 w-[34%] max-w-[11rem]">
          <PhonePreview src={phone} label={alts[1]} lang={lang} size="sm" />
        </div>
      </div>
    </div>
  );
}

/** D'Kolor: drag (or use the arrow keys) to compare before and after. */
export function BeforeAfter({
  lang,
  before,
  after,
  phone,
  alts,
}: {
  lang: Lang;
  before: string;
  after: string;
  phone: string;
  alts: string[];
}) {
  const reduced = useReduced();
  const [box, on] = useOnScreen<HTMLDivElement>();
  const [pos, setPos] = useState(50);
  const touched = useRef(false);
  const hinted = useRef(false);
  const [used, setUsed] = useState(false);

  // Once, the first time it is seen: the handle sweeps to show it can move.
  useEffect(() => {
    if (!on || reduced || hinted.current) return;
    hinted.current = true;
    const o = { v: 50 };
    const t = gsap.timeline({ delay: 0.4, onUpdate: () => !touched.current && setPos(o.v) });
    t.to(o, { v: 78, duration: 0.9, ease: "power2.inOut" })
      .to(o, { v: 24, duration: 1.2, ease: "power2.inOut" })
      .to(o, { v: 50, duration: 0.8, ease: "power2.out" });
    return () => {
      t.kill();
    };
  }, [on, reduced]);

  const label = lang === "es" ? "Comparar antes y después" : "Compare before and after";
  return (
    <div ref={box} className="relative pr-10 pb-10 sm:pr-16">
      <Browser>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={after} alt={alts[0]} loading="lazy" className="absolute inset-0 size-full object-cover" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={before}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        />
        <span className="absolute top-3 left-3 rounded-md bg-navy/85 px-2 py-1 text-sm font-bold text-cream">
          {lang === "es" ? "Antes" : "Before"}
        </span>
        {/* "After" rides just right of the handle: the phone covers the frame's right corner. */}
        <span
          className={`absolute top-3 rounded-md bg-navy/85 px-2 py-1 text-sm font-bold text-cream transition-opacity duration-200 ${
            pos < 72 ? "opacity-100" : "opacity-0"
          }`}
          style={{ left: `calc(${pos}% + 0.75rem)` }}
        >
          {lang === "es" ? "Después" : "After"}
        </span>
        <span aria-hidden="true" className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-cream" style={{ left: `${pos}%` }}>
          <span className="absolute top-1/2 left-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream text-sm font-bold text-navy shadow-lg">
            ‹›
          </span>
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          aria-label={label}
          onChange={(e) => {
            touched.current = true;
            setUsed(true);
            setPos(Number(e.target.value));
          }}
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-navy/90 px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-cream transition-opacity duration-300 ${
            used ? "opacity-0" : "opacity-100"
          }`}
        >
          {lang === "es" ? "Desliza para comparar" : "Slide to compare"}
        </span>
      </Browser>
      <div className="absolute right-0 bottom-0 w-[34%] max-w-[11rem]">
        <PhonePreview src={phone} label={alts[1]} lang={lang} size="sm" />
      </div>
    </div>
  );
}

/** The finance app: each phone crossfades through its screens. */
export function CyclingPhones({ lang, sets, alts }: { lang: Lang; sets: string[][]; alts: string[] }) {
  const reduced = useReduced();
  const [box, on] = useOnScreen<HTMLDivElement>();
  const paused = useMotionPaused();
  const [hold, setHold] = useState(false);
  const [tick, setTick] = useState(0);
  const running = on && !paused && !hold && !reduced;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 3000);
    return () => window.clearInterval(id);
  }, [running]);

  return (
    <div ref={box} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="relative flex items-end justify-center gap-4 sm:gap-6">
        {sets.map((screens, i) => {
          // The second phone changes half a beat later, so they never switch together.
          const shown = (tick + (i === 1 && tick > 0 ? -1 : 0) + screens.length) % screens.length;
          return (
            <div key={i} className={i === 1 ? "mb-10 w-[46%] max-w-[15rem] sm:mb-14" : "w-[46%] max-w-[15rem]"}>
              <div className="relative">
                <PhonePreview src={screens[0]} label={alts[i]} lang={lang} size="sm" />
                {screens.slice(1).map((src, k) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={src}
                    src={src}
                    alt=""
                    loading="lazy"
                    className={`pointer-events-none absolute top-1.5 right-1.5 bottom-1.5 left-1.5 rounded-[1.25rem] object-cover object-top transition-opacity duration-700 sm:top-2 sm:right-2 sm:bottom-2 sm:left-2 sm:rounded-[1.6rem] ${
                      shown === k + 1 ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
