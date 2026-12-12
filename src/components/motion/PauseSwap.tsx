"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Signature } from "@/components/ui/Signature";

/**
 * The pause after "Mi historia": one line, one word that changes. "Software
 * hecho para mí." sits alone on the screen; when it reaches the middle, "mí"
 * rolls up like the year odometer in "Mi recorrido" and "ti." arrives in grana,
 * then "A tu manera." and the signature. The roll is played, not scrubbed, so a
 * fast scroll never leaves it half-way; it rolls back on the way up. Reduced
 * motion shows the finished state.
 */
export function PauseSwap({
  lead,
  from,
  to,
  close,
  sr,
}: {
  lead: string;
  from: string;
  to: string;
  close: string;
  sr: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const strip = el.querySelector<HTMLElement>(".ps-strip");
      const after = el.querySelectorAll<HTMLElement>(".ps-after");
      if (!strip) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        el.dataset.live = "";
        gsap.set(strip, { yPercent: 0 });
        gsap.set(after, { autoAlpha: 0, y: 16 });
        const tl = gsap
          .timeline({ paused: true })
          .to(strip, { yPercent: -50, duration: 0.8, ease: "back.out(1.7)" })
          .to(after, { autoAlpha: 1, y: 0, duration: 0.7, ease: "expo.out", stagger: 0.12 }, "-=0.35");
        const st = ScrollTrigger.create({
          trigger: el,
          start: "center 58%",
          onEnter: () => tl.timeScale(1).play(),
          onLeaveBack: () => tl.timeScale(1.8).reverse(),
        });
        return () => {
          st.kill();
          tl.kill();
          delete el.dataset.live;
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="pause-swap">
      <p className="sr-only">{sr}</p>
      <p aria-hidden="true" className="ps-line font-display font-semibold text-text">
        {lead}{" "}
        <span className="ps-win">
          <span className="ps-strip">
            <span className="ps-word">{from}</span>
            <span className="ps-word ps-to">{to}</span>
          </span>
        </span>
      </p>
      <p aria-hidden="true" className="ps-after ps-close font-display font-semibold">
        {close}
      </p>
      <Signature className="ps-after mt-10 h-14 w-auto text-accent sm:h-20" />
    </div>
  );
}
