"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Signature } from "@/components/ui/Signature";

/**
 * The pause after "Mi historia": "Software hecho para mí." alone on the screen.
 * When it reaches the middle, "mí." steps aside, the grana stone of the logo
 * drops into the gap (squashing as it lands), winds up and rolls into "mí.",
 * which is knocked out of the line (it flies up, turns and falls away); "ti"
 * grows in its place in grana while the stone settles as the full stop. A small flash marks
 * the landing; then "A tu manera." and the signature.
 *
 * Played, not scrubbed, so a fast scroll never leaves it half-way; it plays back
 * quickly on the way up. Positions are measured when it plays. Without the
 * script, and under reduced motion, the finished line shows.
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
  const toWord = to.replace(/\.$/, "");

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const q = (s: string) => el.querySelector<HTMLElement>(s)!;
      const fromEl = q(".ps-from");
      const toEl = q(".ps-to");
      const dot = q(".ps-dot");
      const stone = q(".ps-stone");
      const flash = q(".ps-flash");
      const after = [...el.querySelectorAll<HTMLElement>(".ps-after")];

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        el.dataset.live = "";
        let tl: gsap.core.Timeline | null = null;

        const rest = () => {
          gsap.set(fromEl, { clearProps: "transform,opacity,visibility" });
          gsap.set([toEl, dot, stone, flash], { autoAlpha: 0 });
          gsap.set(after, { autoAlpha: 0, y: 16 });
        };
        rest();

        const build = () => {
          tl?.kill();
          rest();
          gsap.set(stone, { x: 0, y: 0, rotation: 45, scale: 1 });
          gsap.set(dot, { autoAlpha: 1 });
          const d = dot.getBoundingClientRect();
          const st0 = stone.getBoundingClientRect();
          gsap.set(dot, { autoAlpha: 0 });
          const size = stone.offsetWidth;
          // "mí." first steps aside to open a gap; the stone drops into it,
          // so it never rolls across the words before it
          const gap = size * 1.9;
          const dotX = d.left + d.width / 2 - (st0.left + st0.width / 2);
          const dotY = d.top + d.height / 2 - (st0.top + st0.height / 2);
          const dotScale = d.width / st0.width;

          tl = gsap.timeline();
          tl.to(fromEl, { x: gap, duration: 0.45, ease: "power3.inOut" })
            // the stone drops into the gap and squashes as it lands
            .fromTo(
              stone,
              { x: size * 0.15, y: -size * 4, rotation: 45, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.45, ease: "power3.in", immediateRender: false },
              "-=0.15",
            )
            .to(stone, { scaleX: 1.3, scaleY: 0.72, duration: 0.07, ease: "power2.out" })
            .to(stone, { scaleX: 1, scaleY: 1, duration: 0.35, ease: "back.out(2.2)" })
            // wind-up, then one quarter roll into "mí."
            .to(stone, { x: -size * 0.1, rotation: 30, duration: 0.25, ease: "power2.out" }, "-=0.15")
            .to(stone, { x: gap - size * 0.85, rotation: 135, duration: 0.32, ease: "power3.in" })
            .addLabel("hit")
            // "mí." is knocked out: up, turning, then down out of view
            .to(fromEl, { x: gap + size * 6, rotation: 120, duration: 1.1, ease: "power1.out" }, "hit")
            .to(fromEl, { y: -size * 1.8, duration: 0.28, ease: "power2.out" }, "hit")
            .to(fromEl, { y: size * 16, duration: 0.8, ease: "power2.in" }, "hit+=0.28")
            .to(fromEl, { autoAlpha: 0, duration: 0.3 }, "hit+=0.75")
            // the stone recoils from the hit and settles
            .to(stone, { x: gap - size * 1.15, scaleX: 0.82, scaleY: 1.18, duration: 0.1, ease: "power2.out" }, "hit")
            .to(stone, { scaleX: 1, scaleY: 1, duration: 0.4, ease: "back.out(2)" }, "hit+=0.1")
            .fromTo(
              flash,
              { x: gap - size * 0.85, autoAlpha: 0.85, scale: 0.4 },
              { autoAlpha: 0, scale: 2.6, duration: 0.8, ease: "expo.out", immediateRender: false },
              "hit",
            )
            // "ti" grows where "mí." was while the stone becomes its full stop
            .addLabel("grow", "hit+=0.4")
            .fromTo(
              toEl,
              { autoAlpha: 0, scale: 0.35, transformOrigin: "0% 80%" },
              { autoAlpha: 1, scale: 1, duration: 0.75, ease: "expo.out", immediateRender: false },
              "grow",
            )
            .to(stone, { x: dotX, y: dotY, rotation: 45, scale: dotScale, duration: 0.75, ease: "expo.out" }, "grow")
            .set(dot, { autoAlpha: 1 }, "grow+=0.75")
            .set(stone, { autoAlpha: 0 }, "grow+=0.75")
            .to(after, { autoAlpha: 1, y: 0, duration: 0.7, ease: "expo.out", stagger: 0.14 }, "grow+=0.5");
        };

        const st = ScrollTrigger.create({
          trigger: el,
          start: "center 58%",
          onEnter: build,
          onLeaveBack: () => {
            if (tl) tl.timeScale(2.2).reverse();
          },
        });
        return () => {
          st.kill();
          tl?.kill();
          gsap.set([fromEl, toEl, dot, stone, flash, ...after], { clearProps: "all" });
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
        <span className="ps-slot">
          <span className="ps-from">{from}</span>
          <span className="ps-to">
            {toWord}
            <span className="ps-dot" />
          </span>
          <span className="ps-flash" />
          <span className="ps-stone" />
        </span>
      </p>
      <p aria-hidden="true" className="ps-after ps-close font-display font-semibold">
        {close}
      </p>
      <Signature className="ps-after mt-10 h-14 w-auto text-accent sm:h-20" />
    </div>
  );
}
