"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { LabCopy } from "@/content/types";

/**
 * "Trust instrument." Instead of describing the AppSec work, it hands the
 * visitor the controls to it: four defenses they can switch off and on. A
 * central dial reacts to the aggregate risk, each of its four arcs tied to one
 * control (controls map to the display spatially). Switch a defense off and its
 * arc heats from electric blue to danger red, the dial's glow swells, the state
 * word flips to "Exposed", and the plain-language consequence of that one gap
 * slides open beneath the control. Switch it back and everything settles to
 * calm blue.
 *
 * The risk field (arcs + glow + core) is painted imperatively and driven by
 * GSAP tweens on a per-arc progress value, so the response is spring-like and
 * fully interruptible: flip fast and each arc re-targets from its live value
 * (overwrite) with no jump. The discrete text (state, count, badges, legend)
 * is plain React state, so switching language never touches the motion.
 * prefers-reduced-motion keeps the instrument fully interactive but sets every
 * state instantly, with no tweens or CSS transitions.
 */

const BLUE = "oklch(0.58 0.2 258)";
const RED = "oklch(0.64 0.21 25)";
const GAP = "oklch(0.3 0.01 255)";

// p: 0 = sealed (blue), 1 = breached (red). Mid-values heat through magenta.
function arcColor(p: number): string {
  if (p < 0.001) return BLUE;
  return `color-mix(in oklch, ${RED} ${Math.round(p * 100)}%, ${BLUE})`;
}

export function TrustInstrument({ dict }: { dict: LabCopy }) {
  const reduced = useReducedMotion();
  const mo = (cls: string) => (reduced ? "" : cls);

  const [on, setOn] = useState<boolean[]>(() => dict.defenses.map(() => true));
  const [touched, setTouched] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const dialRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const arcs = useRef(dict.defenses.map(() => ({ p: 0 })));

  const paint = () => {
    const dial = dialRef.current;
    const core = coreRef.current;
    if (!dial || !core) return;

    const parts: string[] = [];
    let start = -45;
    for (let i = 0; i < 4; i++) {
      const c = arcColor(arcs.current[i]?.p ?? 0);
      parts.push(`${c} ${start + 2}deg ${start + 88}deg`);
      parts.push(`${GAP} ${start + 88}deg ${start + 92}deg`);
      start += 90;
    }
    dial.style.background = `conic-gradient(from 0deg, ${parts.join(", ")})`;

    const sum = arcs.current.reduce((a, s) => a + s.p, 0);
    const mx = arcs.current.reduce((a, s) => Math.max(a, s.p), 0);
    dial.style.boxShadow =
      `0 0 ${Math.round(12 + sum * 6)}px oklch(0.58 0.2 258 / ${((1 - mx * 0.7) * 0.4).toFixed(3)}),` +
      ` 0 0 ${Math.round(10 + sum * 9)}px oklch(0.64 0.21 25 / ${(mx * 0.5).toFixed(3)})`;
    core.style.borderColor = `color-mix(in oklch, ${arcColor(mx)} 55%, transparent)`;
  };

  // Paint the resting (all-sealed) state once the refs exist.
  useGSAP(() => paint(), { scope: stageRef, dependencies: [reduced] });

  const toggle = (i: number) => {
    const next = !on[i];
    setOn((prev) => prev.map((v, idx) => (idx === i ? next : v)));
    setTouched(true);
    const arc = arcs.current[i];
    const target = next ? 0 : 1;
    if (reduced) {
      arc.p = target;
      paint();
      return;
    }
    gsap.to(arc, {
      p: target,
      duration: 0.5,
      ease: "power3.out",
      overwrite: true,
      onUpdate: paint,
    });
  };

  const openCount = on.filter((v) => !v).length;
  const safe = openCount === 0;
  const noun = openCount === 1 ? dict.vectorOne : dict.vectorMany;
  const legend = safe
    ? dict.legendSafe
    : openCount === 1
      ? dict.legendOne
      : dict.legendMany.replace("{n}", String(openCount));
  const hintText = !touched ? dict.hint : safe ? dict.hintSafe : dict.hintExposed;

  return (
    <div className="mx-auto max-w-4xl">
      <div
        ref={stageRef}
        role="group"
        aria-label={dict.dialLabel}
        className="flex flex-col items-center gap-8 md:flex-row md:gap-12"
      >
        {/* Dial: four arcs (one per defense) around a reactive core */}
        <div className="flex shrink-0 flex-col items-center gap-3.5">
          <div
            ref={dialRef}
            aria-hidden="true"
            className="relative grid size-[188px] place-items-center rounded-full"
          >
            <div
              ref={coreRef}
              className="flex size-[140px] flex-col items-center justify-center gap-1.5 rounded-full border border-accent/50 bg-surface text-center"
            >
              <span
                className={`text-lg font-medium tracking-tight ${mo("transition-colors duration-300")} ${
                  safe ? "text-accent" : "text-danger"
                }`}
              >
                {safe ? dict.stateSafe : dict.stateExposed}
              </span>
              <span className="font-mono text-[11px] text-muted">
                {openCount} {noun}
              </span>
            </div>
          </div>
          <p
            aria-live="polite"
            className="min-h-[2.25rem] max-w-[13rem] text-center text-[12.5px] leading-snug text-muted"
          >
            {legend}
          </p>
        </div>

        {/* Controls: each toggle maps to its arc; its consequence opens below */}
        <div className="flex w-full flex-1 flex-col gap-2.5">
          {dict.defenses.map((d, i) => {
            const isOn = on[i];
            return (
              <div
                key={i}
                className={`rounded-xl border px-3.5 py-3 ${mo("transition-colors duration-300")} ${
                  isOn ? "border-border bg-surface" : "border-danger/40 bg-danger/5"
                }`}
              >
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={isOn}
                    aria-label={`${d.label}: ${isOn ? dict.badgeOn : dict.badgeOff}`}
                    onClick={() => toggle(i)}
                    className="relative flex h-11 w-12 shrink-0 cursor-pointer items-center justify-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  >
                    <span
                      className={`relative h-7 w-[46px] rounded-full border ${mo("transition-colors duration-300")} ${
                        isOn ? "border-accent bg-accent/70" : "border-border bg-surface-2"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute left-0.5 top-0.5 size-[22px] rounded-full ${mo("transition-transform duration-300 ease-out")} ${
                          isOn ? "translate-x-[18px] bg-text" : "translate-x-0 bg-muted"
                        }`}
                      />
                    </span>
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="text-[15px] font-medium leading-tight text-text">
                      {d.label}
                    </div>
                    <div className="mt-0.5 font-mono text-[11.5px] text-faint">
                      {d.tech}
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[11px] ${mo("transition-colors duration-300")} ${
                      isOn ? "bg-accent-soft text-accent" : "bg-danger/15 text-danger"
                    }`}
                  >
                    {isOn ? dict.badgeOn : dict.badgeOff}
                  </span>
                </div>

                <div
                  className={`grid ${mo("transition-all duration-300 ease-out")} ${
                    isOn ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="mt-2.5 flex items-start gap-2 text-[13px] leading-snug text-danger">
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="mt-0.5 size-3.5 shrink-0"
                      >
                        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
                        <line x1="12" y1="9" x2="12" y2="13" />
                        <line x1="12" y1="17" x2="12.01" y2="17" />
                      </svg>
                      <span>{d.consequence}</span>
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p
        aria-live="polite"
        className="mt-8 text-center font-mono text-xs text-faint"
      >
        {hintText}
      </p>
      <p className="mt-5 text-center font-mono text-[11px] text-faint/80">
        {dict.caption}
      </p>
    </div>
  );
}
