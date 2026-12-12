import type { CSSProperties } from "react";
import { InView } from "@/components/motion/InView";
import { Signature } from "@/components/ui/Signature";
import { WordHighlight } from "@/components/motion/WordHighlight";
import type { Dictionary } from "@/content/types";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * "Mi historia" (option A, editorial): the title on the left, the story in a
 * narrow reading column, and what friends said as a large quote whose grana
 * underline draws itself once. The title stays beside the story while it is read
 * (sticky), and the closing statement gets a screen of its own: a pause, lit word
 * by word.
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
          <h2
            className="rv mt-4 max-w-[12ch] text-[length:var(--text-h1)] leading-[1.06] tracking-[-0.03em]"
            style={step(1)}
          >
            {about.heading}
          </h2>
        </InView>

        <div className="max-w-[36rem]">
          <InView className="space-y-5 text-lg text-muted">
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

      {/* The pause: the statement alone on a whole screen, lit word by word. */}
      <div className="flex min-h-[100svh] items-center px-6 py-[var(--space-tight)]">
        <InView className="mx-auto w-full max-w-[1200px]">
          <div className="mx-auto max-w-[46rem]">
            <WordHighlight
              text={about.after}
              accentFrom={about.after.split(" ").length - 3}
              className="font-display text-[length:var(--text-pause)] leading-[1.18] font-semibold tracking-[-0.025em] text-text"
            />
            <Signature className="rv mt-10 h-14 w-auto text-accent sm:h-20" />
          </div>
        </InView>
      </div>
    </section>
  );
}
