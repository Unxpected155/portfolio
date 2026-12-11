"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Moment `word-highlight` (design-taste-frontend): the statement rests in the
 * muted tone (still readable) and turns to ink word by word as it crosses the
 * middle of the screen; the last words turn grana. It runs back on the way up.
 * Reduced motion shows the finished statement.
 */
export function WordHighlight({ text, accentFrom, className }: { text: string; accentFrom: number; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const spans = el.querySelectorAll<HTMLElement>("[data-w]");
      el.dataset.live = "1";
      // GSAP cannot tween a CSS variable: read the real colours (they follow the theme on refresh).
      const css = (v: string) => getComputedStyle(el).getPropertyValue(v).trim();
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 50%", scrub: 0.4, invalidateOnRefresh: true },
      });
      spans.forEach((w, i) => {
        tl.fromTo(
          w,
          { color: () => css("--color-muted") },
          { color: () => css(w.dataset.accent ? "--color-accent" : "--color-text"), ease: "none", duration: 1 },
          i * 0.6,
        );
      });
      ScrollTrigger.refresh();
      return () => {
        delete el.dataset.live;
      };
    });
    return () => mm.revert();
  });

  return (
    <p ref={ref} className={`word-highlight ${className ?? ""}`}>
      {words.map((w, i) => (
        <span key={i} data-w="" data-accent={i >= accentFrom ? "1" : undefined}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
