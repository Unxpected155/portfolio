"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

/**
 * The hero headline rises line by line from behind a mask, once, on load
 * (reference: Museum of Motion "Mask", variant Rise). Reduced motion shows it
 * at once. CSS keeps it hidden until this runs, with a timed fallback.
 */
export function HeroHeadline({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(el, { autoAlpha: 1 });
      return;
    }
    let played = false;
    const split = SplitText.create(el, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit(self) {
        // The masks clip each line; give them room for descenders (the g of "negocio").
        self.masks.forEach((m) => {
          (m as HTMLElement).style.paddingBottom = "0.14em";
          (m as HTMLElement).style.marginBottom = "-0.14em";
        });
        gsap.set(el, { autoAlpha: 1 });
        if (played) return;
        played = true;
        return gsap.from(self.lines, {
          yPercent: 105,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.09,
          delay: 0.1,
        });
      },
    });
    return () => split.revert();
  });

  return (
    <h1 ref={ref} data-hero-h1 className={className}>
      {children}
    </h1>
  );
}
