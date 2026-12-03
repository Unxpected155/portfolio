"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { markBooted, willBoot } from "@/lib/boot";

type LenisWindow = Window & { __lenis?: { stop: () => void; start: () => void } };

/**
 * First-load boot screen. A GSAP sequence raises the "GP" monogram, fills a
 * progress rail toward readiness (fonts + window load, with a minimum on-screen
 * time and a hard safety timeout), then lifts the whole panel like a curtain to
 * reveal the site. For reduced-motion and returning visitors `willBoot()` is
 * false, so the overlay unmounts inside the layout effect before first paint
 * (no flash) and the hero builds its entrance immediately.
 */
export function Preloader({ caption }: { caption?: string }) {
  const [show, setShow] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const root = rootRef.current;
      if (!root || !contextSafe) return;
      const de = document.documentElement;

      // Reduced-motion / returning visitor: unmount before paint, no flash.
      if (!willBoot()) {
        markBooted();
        setShow(false);
        return;
      }

      const q = gsap.utils.selector(root);
      de.classList.add("booting");
      (window as LenisWindow).__lenis?.stop();

      let finished = false;
      const teardown = () => {
        de.classList.remove("booting");
        (window as LenisWindow).__lenis?.start();
        markBooted();
        setShow(false);
      };

      // Hard failsafe (native timer, independent of the GSAP ticker): tear the
      // overlay down without animation if anything stalls — never trap the user.
      const hardUnlock = window.setTimeout(() => {
        if (finished) return;
        finished = true;
        teardown();
      }, 6000);

      const exit = contextSafe(() => {
        if (finished) return;
        finished = true;
        window.clearTimeout(hardUnlock);
        const out = gsap.timeline({ onComplete: teardown });
        out
          .to(q("[data-pl='inner']"), {
            opacity: 0,
            y: -20,
            duration: 0.4,
            ease: "power2.in",
          })
          .to(root, { yPercent: -100, duration: 0.85, ease: "expo.inOut" }, "-=0.08");
      });

      const prog = { v: 0 };
      const barFill = q("[data-pl='bar']")[0] as HTMLElement | undefined;
      const pct = q("[data-pl='pct']")[0] as HTMLElement | undefined;
      const paint = () => {
        if (barFill) barFill.style.transform = `scaleX(${prog.v})`;
        if (pct) pct.textContent = `${Math.round(prog.v * 100)}%`;
      };

      const tl = gsap.timeline();
      tl.set(root, { autoAlpha: 1 })
        .fromTo(
          q("[data-pl='char']"),
          { yPercent: 125, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.7, ease: "power4.out", stagger: 0.09 },
        )
        .fromTo(
          q("[data-pl='dot']"),
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(2)" },
          "-=0.25",
        )
        .fromTo(
          q("[data-pl='meta']"),
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" },
          "-=0.15",
        );

      // Progress reflects real milestones, not a blind sweep: boot acknowledged,
      // then fonts in, then fully ready (fonts + window load) → complete + lift.
      const setProg = (v: number, d: number) =>
        gsap.to(prog, { v, duration: d, ease: "power2.out", onUpdate: paint });
      setProg(0.3, 0.7);

      const start = performance.now();
      const MIN_MS = 900; // let the brand intro land; not idle padding
      let readied = false;
      const onReady = contextSafe(() => {
        if (readied) return;
        readied = true;
        const wait = Math.max(0, MIN_MS - (performance.now() - start));
        gsap.delayedCall(wait / 1000, () => {
          gsap.to(prog, {
            v: 1,
            duration: 0.3,
            ease: "power2.out",
            onUpdate: paint,
            onComplete: exit,
          });
        });
      });

      const fontsReady =
        document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
      fontsReady.then(() => {
        if (!readied) setProg(0.7, 0.4);
      });
      const whenLoaded = () => fontsReady.then(onReady);
      if (document.readyState === "complete") whenLoaded();
      else window.addEventListener("load", whenLoaded, { once: true });

      // Hard safety: never trap the user behind the curtain.
      const safety = gsap.delayedCall(4, onReady);

      return () => {
        safety.kill();
        window.clearTimeout(hardUnlock);
        (window as LenisWindow).__lenis?.start();
      };
    },
    { scope: rootRef },
  );

  if (!show) return null;

  return (
    <div ref={rootRef} data-pl="root" className="pl-root" aria-hidden="true">
      <div data-pl="inner" className="pl-inner">
        <div className="pl-mark font-display">
          <span data-pl="char" className="pl-char">
            G
          </span>
          <span data-pl="char" className="pl-char">
            P
          </span>
          <span data-pl="dot" className="pl-dot" />
        </div>
        <div data-pl="meta" className="pl-meta">
          <div className="pl-rail">
            <span data-pl="bar" className="pl-bar" />
          </div>
          <div className="pl-meta-row font-mono">
            {caption ? <span className="pl-caption">{caption}</span> : <span />}
            <span data-pl="pct" className="pl-pct">
              0%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Preloader;
