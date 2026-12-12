"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type LenisWindow = Window & { __lenis?: Lenis };

/**
 * Lenis smooth scroll, wired into the GSAP ticker so ScrollTrigger stays in
 * sync. Disabled entirely for reduced-motion users. Also upgrades same-page
 * anchor links to a smooth, header-aware scroll.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    });
    (window as LenisWindow).__lenis = lenis;

    // Mark scrolls the page does on its own (menu links, back to top, "go to
    // step"), so moments that hold the page (PauseSwap) let them pass.
    const scrollTo = lenis.scrollTo.bind(lenis);
    lenis.scrollTo = ((target, options = {}) => {
      // Lenis also routes wheel input through scrollTo, flagged programmatic: false
      if (options.programmatic === false) return scrollTo(target, options);
      document.documentElement.dataset.autoScroll = "";
      const done = () => {
        delete document.documentElement.dataset.autoScroll;
      };
      scrollTo(target, {
        ...options,
        onComplete: (l) => {
          done();
          options.onComplete?.(l);
        },
      });
      // a scroll that never completes (interrupted) must not leave the mark
      window.setTimeout(done, ((options.duration ?? 1.1) + 0.4) * 1000);
    }) as typeof lenis.scrollTo;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -90 });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete (window as LenisWindow).__lenis;
    };
  }, []);

  return null;
}
