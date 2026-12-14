import type { CSSProperties } from "react";
import { InView } from "@/components/motion/InView";
import { PauseSwap } from "@/components/motion/PauseSwap";
import type { Dictionary } from "@/content/types";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * "Mi historia" (option A, editorial): the title on the left, the story in a
 * narrow reading column, and what friends said as a large quote whose grana
 * underline draws itself once. The title stays beside the story while it is read
 * (sticky), and the story closes on a screen of its own (PauseSwap).
 */
export function About({ dict }: { dict: Dictionary }) {
  const { about } = dict;

  return (
    <section id="historia" className="scroll-mt-20 pt-[var(--space-section)]">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <InView className="lg:sticky lg:top-32 lg:self-start lg:pt-2">
          <p className="rv flex items-center gap-3 text-base font-semibold text-muted" style={step(0)}>
            <span aria-hidden="true" className="size-2 rotate-45 bg-accent" />
            {about.label}
          </p>
          <h1
            className="rv mt-4 max-w-[12ch] text-[length:var(--text-h1)] leading-[1.06] tracking-[-0.03em]"
            style={step(1)}
          >
            {about.heading}
          </h1>
          {/* The person behind the story. */}
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, already sized */}
          <img
            src="/images/gabriel/retrato.webp"
            alt={dict.contact.photoAlt}
            width={864}
            height={1152}
            className="rv mt-8 w-40 rounded-lg object-cover sm:w-56 lg:w-64"
            style={step(2)}
          />
        </InView>

        <div className="max-w-[36rem]">
          <InView className="space-y-5 text-base text-muted">
            {about.before.map((paragraph, i) => (
              <p key={paragraph} className="rv" style={step(i + 1)}>
                {paragraph}
              </p>
            ))}
          </InView>

          <InView as="figure" className="mt-10 sm:mt-12" threshold={0.6}>
            <blockquote className="rv font-display text-[length:var(--text-h1)] font-semibold leading-[1.1] tracking-[-0.025em] text-text">
              <p>
                <span className="draw-underline">
                  {about.quote}
                  {/* A marker stroke, not a ruled line: a slight curve with round ends. */}
                  <svg aria-hidden="true" viewBox="0 0 200 12" preserveAspectRatio="none">
                    <path d="M3 8.5 C 45 4.5, 120 3.5, 197 6" pathLength={1} />
                  </svg>
                </span>
              </p>
            </blockquote>
          </InView>
        </div>
      </div>

      {/* The pause: one line alone on a whole screen; "mí" turns into "ti". */}
      <div data-pause-box className="flex min-h-[100svh] items-center overflow-x-clip px-6 py-[var(--space-tight)]">
        <InView className="mx-auto w-full max-w-[1200px]">
          <div className="mx-auto w-fit max-w-full">
            <PauseSwap {...about.pause} />
          </div>
        </InView>
      </div>
    </section>
  );
}
