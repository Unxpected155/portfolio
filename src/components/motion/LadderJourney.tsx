"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * "Mi recorrido": a line of light climbs the career ladder.
 *
 * Desktop: the section holds still (pinned) with the whole ladder in view,
 * scaled to fit the screen. Scrolling is the one variable that drives it all:
 * a grana line of light grows up the 45° guide from 2021 to today, the brand's
 * stone rides its tip with a halo that lights the night around it, each
 * milestone switches on as the stone reaches it (awards flash once), and a
 * large ghost year in the empty corner counts the climb. The last stretch holds
 * the finished, fully lit ladder before the page moves on.
 *
 * Phones: no pin; each milestone lights as it crosses the screen and its
 * connector fills with light. Reduced motion: the ladder rests fully lit.
 */
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

export function LadderJourney({
  steps,
  years,
  intro,
  children,
}: {
  /** Number of treads (milestones − 1). */
  steps: number;
  /** Year of each milestone, oldest first, for the ghost counter. */
  years: string[];
  intro: ReactNode;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      const items = () => Array.from(el.querySelectorAll<HTMLElement>(".ladder-step"));
      // The list runs newest to oldest; the climb starts at the bottom stone.
      const byClimb = () => items().reverse();
      const light = (li: HTMLElement, on: boolean) => {
        if (on) li.dataset.lit = "";
        else delete li.dataset.lit;
      };

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        const stage = el.querySelector<HTMLElement>(".ladder-stage");
        const fit = el.querySelector<HTMLElement>(".ladder-fit");
        const ladder = el.querySelector<HTMLElement>(".ladder");
        const guide = el.querySelector<SVGSVGElement>(".ladder-line");
        const lines = el.querySelectorAll<SVGLineElement>(".ladder-light line");
        const riders = el.querySelectorAll<HTMLElement>(".ladder-stone, .ladder-halo");
        const ghost = el.querySelector<HTMLElement>(".ladder-ghost");
        if (!stage || !fit || !ladder || !guide || !ghost) return;

        // Scale the ladder so the whole climb fits on one screen.
        const resize = () => {
          ladder.style.removeProperty("--fit");
          fit.style.removeProperty("height");
          const room = stage.clientHeight - fit.offsetTop - parseFloat(getComputedStyle(stage).paddingBottom);
          const natural = ladder.offsetHeight;
          const s = Math.min(1, Math.max(0.55, room / natural));
          ladder.style.setProperty("--fit", s.toFixed(4));
          fit.style.height = `${natural * s}px`;
        };
        resize();
        ScrollTrigger.addEventListener("refreshInit", resize);

        el.dataset.live = "";
        const climb = byClimb();
        // Odometer: the first digits stay, the last one rolls to the next year
        // inside its window, overshooting a touch before it settles.
        const strip = ghost.querySelector<HTMLElement>(".ladder-ghost-strip");
        let shownYear = "";
        const setYear = (y: string) => {
          if (y === shownYear || !strip) return;
          const first = shownYear === "";
          shownYear = y;
          const yPercent = -Number(y.slice(-1)) * 10;
          // y: 0 drops the resting offset GSAP would otherwise read from the CSS transform
          if (first) gsap.set(strip, { y: 0, yPercent });
          else gsap.to(strip, { yPercent, duration: 0.8, ease: "back.out(1.7)", overwrite: true });
        };
        setYear(years[0]);

        const CLIMB = 0.86; // the rest of the pin holds the finished ladder
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 1.6)}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = Math.min(1, self.progress / CLIMB);
              let reached = 0;
              climb.forEach((li, n) => {
                const on = p > 0.002 && p >= n / steps - 0.012;
                light(li, on);
                if (on) reached = n;
              });
              setYear(years[reached]);
            },
          },
        });
        // pathLength 100, not 1: GSAP rounds px values, and 0..1 would jump in one step.
        // The riders live inside the scaled ladder, so they move in its own (unscaled) pixels.
        tl.fromTo(lines, { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: CLIMB }, 0)
          .fromTo(
            riders,
            { x: 0, y: () => guide.clientHeight },
            { x: () => guide.clientWidth, y: 0, duration: CLIMB },
            0,
          )
          .fromTo(riders, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.03 }, 0)
          .to({}, { duration: 1 - CLIMB });

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", resize);
          delete el.dataset.live;
          ladder.style.removeProperty("--fit");
          fit.style.removeProperty("height");
          items().forEach((li) => light(li, false));
        };
      });

      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 1023px)", () => {
        el.dataset.live = "";
        const triggers = items().map((li) =>
          ScrollTrigger.create({
            trigger: li,
            start: "top 62%",
            onEnter: () => light(li, true),
            onLeaveBack: () => light(li, false),
          }),
        );
        return () => {
          triggers.forEach((t) => t.kill());
          delete el.dataset.live;
          items().forEach((li) => light(li, false));
        };
      });

      ScrollTrigger.refresh();
      return () => mm.revert();
    },
    { scope: root, dependencies: [steps] },
  );

  const vars = { "--steps": steps } as CSSProperties;
  const finalYear = years[years.length - 1];

  return (
    <div ref={root} className="ladder-journey">
      <div className="ladder-stage">
        <div className="ladder-intro">{intro}</div>
        <div className="ladder-fit mt-14">
          <div className="ladder relative" style={vars}>
            <span aria-hidden="true" className="ladder-ghost pointer-events-none absolute hidden lg:flex">
              <span className="ladder-ghost-pre">{finalYear.slice(0, -1)}</span>
              <span className="ladder-ghost-win">
                <span
                  className="ladder-ghost-strip"
                  style={{ "--d": Number(finalYear.slice(-1)) } as CSSProperties}
                >
                  {DIGITS.map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </span>
              </span>
            </span>
            {/* the faint 45° track, oldest stone (bottom left) to newest (top right) */}
            <svg
              aria-hidden="true"
              className="ladder-line pointer-events-none absolute hidden lg:block"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <line x1="0" y1="100" x2="100" y2="0" />
            </svg>
            {/* the line of light: a soft glow under a bright core */}
            <svg
              aria-hidden="true"
              className="ladder-line ladder-light pointer-events-none absolute hidden lg:block"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="ladder-core" gradientUnits="userSpaceOnUse" x1="0" y1="100" x2="100" y2="0">
                  <stop offset="0" stopColor="#7a1426" />
                  <stop offset="0.7" stopColor="#c51b32" />
                  <stop offset="1" stopColor="#f0a3ad" />
                </linearGradient>
              </defs>
              <line className="ladder-glow" x1="0" y1="100" x2="100" y2="0" pathLength={100} />
              <line className="ladder-core" x1="0" y1="100" x2="100" y2="0" pathLength={100} />
            </svg>
            <span aria-hidden="true" className="ladder-halo pointer-events-none absolute hidden lg:block" />
            <span aria-hidden="true" className="ladder-stone pointer-events-none absolute hidden lg:block" />
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
