import type { CSSProperties } from "react";
import { InView } from "@/components/motion/InView";
import { Signature } from "@/components/ui/Signature";
import { WordHighlight } from "@/components/motion/WordHighlight";
import type { Dictionary } from "@/content/types";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * "Mi historia" (option A, editorial): the title on the left, the story in a
 * narrow reading column, and what friends said as a large quote whose grana
 * underline draws itself once (the section's only grana moment). No image: the
 * app already appears in the first screen and in Projects.
 */
export function About({ dict }: { dict: Dictionary }) {
  const { about } = dict;

  return (
    <section id="historia" className="scroll-mt-20 py-24 sm:py-32 lg:py-40">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <InView className="lg:pt-2">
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

          <InView as="figure" className="my-10 sm:my-12" threshold={0.6}>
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

          <InView>
            {/* The section's statement: lit word by word as it is read. "a tu manera" ends in grana. */}
            <WordHighlight
              text={about.after}
              accentFrom={about.after.split(" ").length - 3}
              className="font-display text-[length:var(--text-h3)] leading-[1.35] font-semibold tracking-[-0.01em] text-text"
            />
            <Signature className="rv mt-8 h-14 w-auto text-accent sm:h-16" />
          </InView>
        </div>
      </div>
    </section>
  );
}
