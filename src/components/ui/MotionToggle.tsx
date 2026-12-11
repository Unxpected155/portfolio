"use client";

import { Pause, Play } from "lucide-react";
import type { Lang } from "@/content/types";
import { cn } from "@/lib/cn";
import { setMotionPaused, useMotionPaused } from "@/lib/motionPause";

/** The site's one pause control for its moving examples (WCAG 2.2.2). */
export function MotionToggle({ lang, className = "inline-flex", withLabel = false }: { lang: Lang; className?: string; withLabel?: boolean }) {
  const paused = useMotionPaused();
  const label =
    lang === "es"
      ? paused
        ? "Reanudar animaciones"
        : "Pausar animaciones"
      : paused
        ? "Resume animations"
        : "Pause animations";
  return (
    <button
      type="button"
      aria-pressed={paused}
      aria-label={withLabel ? undefined : label}
      title={label}
      onClick={() => setMotionPaused(!paused)}
      className={cn(
        "min-h-12 min-w-12 cursor-pointer items-center justify-center gap-2 rounded-lg text-text transition-[background-color,transform] duration-[120ms] ease-[var(--ease-on-screen)] hover:bg-surface active:scale-[0.97]",
        withLabel && "px-3 font-bold",
        className,
      )}
    >
      {paused ? <Play aria-hidden="true" strokeWidth={1.75} className="size-5" /> : <Pause aria-hidden="true" strokeWidth={1.75} className="size-5" />}
      {withLabel ? label : null}
    </button>
  );
}
