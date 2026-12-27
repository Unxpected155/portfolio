"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { HelpStep, Lang } from "@/content/types";
import { useMotionPaused } from "@/lib/motionPause";
import {
  BuildPanel,
  ChatPanel,
  DeliverPanel,
} from "@/components/motion/HelpPanels";

/**
 * "Así trabajamos" in about one screen: the three steps are always readable
 * together, with no pinned scroll. From 1024 px up, choosing a step shows its
 * live panel on the right; it never changes on its own. Phones get the steps
 * alone, so the section stays short.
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
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const paused = useMotionPaused();

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.25,
    });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  const live = desk && visible && !paused && !reduced;

  return (
    <div ref={wrap} className="grid items-center gap-16 lg:grid-cols-[1fr_1.05fr]">
      <div>
        {head}
        <ol className="mt-10 space-y-8 lg:mt-8 lg:-ml-4 lg:space-y-1">
          {steps.map((item, i) => (
            <li key={item.title}>
              {desk ? (
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={i === active ? "step" : undefined}
                  className={`block w-full cursor-pointer rounded-xl p-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent ${
                    i === active ? "bg-surface" : "hover:bg-surface/60"
                  }`}
                >
                  <Step i={i} item={item} on={i === active} />
                </button>
              ) : (
                <div className="lg:p-4">
                  <Step i={i} item={item} on />
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
      <div className="hidden lg:block">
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

function Step({ i, item, on }: { i: number; item: HelpStep; on: boolean }) {
  return (
    <div className="grid grid-cols-[1.5rem_1fr] items-baseline gap-x-4">
      <span
        className={`font-display text-[length:var(--text-h2)] leading-none font-semibold tabular-nums transition-colors duration-200 ${
          on ? "text-text" : "text-muted"
        }`}
      >
        {i + 1}
      </span>
      <div className="max-w-[30rem]">
        <h3 className="text-[length:var(--text-h3)] leading-[1.2] tracking-[-0.015em] text-text">
          {item.title}
        </h3>
        <p className="mt-2 text-base text-muted">{item.body}</p>
      </div>
    </div>
  );
}
