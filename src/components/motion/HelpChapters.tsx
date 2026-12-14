"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { HelpStep, Lang } from "@/content/types";
import { useMotionPaused } from "@/lib/motionPause";
import {
  BuildPanel,
  ChatPanel,
  DeliverPanel,
} from "@/components/motion/HelpPanels";

/**
 * "Cómo te ayudo" as pinned chapters (design-taste-frontend moment
 * `pinned-chapters`). From 1024 px up with motion allowed, the section holds
 * for two screens of scroll: the three steps open one at a time on the left
 * and the frame on the right crossfades to that step, live. Phones and reduced
 * motion show every step with its own panel, one after another.
 */

const RM = "(prefers-reduced-motion: reduce)";
const DESK = "(min-width: 1024px)";
const sub = (q: string) => (cb: () => void) => {
  const mq = window.matchMedia(q);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useMedia = (q: string) =>
  useSyncExternalStore(
    sub(q),
    () => window.matchMedia(q).matches,
    () => false,
  );

const PANELS = [ChatPanel, BuildPanel, DeliverPanel];

export function HelpChapters({
  lang,
  steps,
  head,
}: {
  lang: Lang;
  steps: HelpStep[];
  head: ReactNode;
}) {
  const reduced = useMedia(RM);
  const desk = useMedia(DESK);
  const pinned = desk && !reduced;
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const trig = useRef<ScrollTrigger | null>(null);
  const [visible, setVisible] = useState(false);
  const paused = useMotionPaused();

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.25,
    });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      if (!pinned || !wrap.current) return;
      const st = ScrollTrigger.create({
        trigger: wrap.current,
        start: "top top",
        end: "+=200%",
        pin: true,
        // Measured before the header's triggers, which sit lower on the page.
        refreshPriority: 1,
        onUpdate: (self) =>
          setActive(Math.min(2, Math.floor(self.progress * 3))),
      });
      // Triggers made before this pin (the header's section highlight) must re-measure.
      ScrollTrigger.refresh();
      trig.current = st;
      return () => {
        st.kill();
        trig.current = null;
      };
    },
    { dependencies: [pinned] },
  );

  const live = visible && !paused && !reduced;

  // A step can be chosen directly: scroll to the middle of its stretch of the pin.
  const goTo = (i: number) => {
    const st = trig.current;
    if (!st) return;
    const y = st.start + ((i + 0.5) / 3) * (st.end - st.start);
    const lenis = (window as Window & { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(y, { duration: 0.8 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };
  if (!pinned) {
    // Phones and reduced motion: each step, then its panel.
    return (
      <div ref={wrap} className="lg:pt-32">
        {head}
        <ol className="mt-14 space-y-14">
          {steps.map((item, i) => {
            const Panel = PANELS[i];
            return (
              <li key={item.title}>
                <Step i={i} item={item} on />
                <div className="mt-6 flex min-h-[22rem] flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_24px_48px_-32px_rgb(0_0_0/0.45)] [&>*]:flex-1">
                  <Panel lang={lang} running={live} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  return (
    <div
      ref={wrap}
      className="grid min-h-svh grid-cols-[1fr_1.05fr] items-center gap-16 py-24"
    >
      <div>
        {head}
        <ol className="relative mt-12">
          {steps.map((item, i) => (
            <li key={item.title} className="relative pb-10 last:pb-0">
              {i < steps.length - 1 ? <Connector lit={active > i} /> : null}
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-current={i === active ? "step" : undefined}
                className="-m-3 block w-[calc(100%+1.5rem)] cursor-pointer rounded-xl p-3 text-left transition-colors duration-200 hover:bg-bg/60 focus-visible:outline-2 focus-visible:outline-accent"
              >
                <Step i={i} item={item} on={i === active} />
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <p className="mb-3 text-sm font-semibold text-muted" aria-live="polite">
          {lang === "es" ? `Paso ${active + 1} de 3` : `Step ${active + 1} of 3`}
        </p>
        <div className="relative h-[30rem] overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_30px_60px_-36px_rgb(0_0_0/0.5)]">
          {PANELS.map((Panel, i) => (
            <div
              key={i}
              aria-hidden={i !== active}
              className={`absolute inset-0 transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-0"}`}
            >
              <Panel lang={lang} running={live && i === active} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * The guide between two steps: it starts under one step's diamond and stops
 * above the next number, so it never crosses a digit. When the step is done
 * the grana light runs down it from the top, with a soft glow.
 */
function Connector({ lit }: { lit: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute top-[6.4rem] bottom-3 left-8 w-[3px] -translate-x-1/2 overflow-hidden rounded-full bg-border"
    >
      <span
        className={`block h-full w-full origin-top rounded-full bg-accent shadow-[0_0_10px_rgb(197_27_50/0.55)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          lit ? "scale-y-100" : "scale-y-0"
        }`}
      />
    </span>
  );
}

function Step({ i, item, on }: { i: number; item: HelpStep; on: boolean }) {
  return (
    <div className="grid grid-cols-[4rem_1fr] gap-x-5">
      <div className="flex flex-col items-center">
        <span
          className={`block w-full text-center font-display text-[3.25rem] leading-none font-semibold tabular-nums transition-colors duration-300 sm:text-[4rem] ${
            on ? "text-text" : "text-muted"
          }`}
        >
          {i + 1}
        </span>
        <span
          aria-hidden="true"
          className={`relative mt-3 size-3.5 rotate-45 rounded-[2px] transition-[background-color,box-shadow,scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            on
              ? "scale-110 bg-accent shadow-[0_0_0_5px_rgb(197_27_50/0.14),0_0_14px_rgb(197_27_50/0.5)]"
              : "bg-border"
          }`}
        />
      </div>
      <div className="max-w-[30rem] pt-1.5">
        <h3
          className={`text-[length:var(--text-h3)] leading-[1.2] tracking-[-0.015em] transition-colors duration-300 ${
            on ? "text-text" : "text-muted"
          }`}
        >
          {item.title}
        </h3>
        <p className="mt-3 text-base text-muted">{item.body}</p>
      </div>
    </div>
  );
}
