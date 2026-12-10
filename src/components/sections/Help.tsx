import type { CSSProperties } from "react";
import { InView } from "@/components/motion/InView";
import { Button } from "@/components/ui/Button";
import type { Dictionary, Lang } from "@/content/types";
import { whatsappHref } from "@/lib/site";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * "Cómo te ayudo" (option A): the three steps climb a 45° stair, the roof angle
 * of the logo. On large screens every step moves one "tread" right and one down,
 * and the treads are square, so the line through the stones is exactly 45°.
 * Phones stack the steps on the left with a straight guide line.
 */
export function Help({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const { help } = dict;
  const wa = whatsappHref(lang);

  return (
    <section id="ayuda" className="scroll-mt-20 bg-surface py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1200px] px-6">
        <InView>
          <p className="rv flex items-center gap-3 text-base font-semibold text-muted" style={step(0)}>
            <span aria-hidden="true" className="size-2 rotate-45 bg-accent" />
            {help.label}
          </p>
          <h2
            className="rv mt-4 text-[length:var(--text-h1)] leading-[1.06] tracking-[-0.03em]"
            style={step(1)}
          >
            {help.heading}
          </h2>
        </InView>

        <InView as="div" className="stair relative mt-14 lg:mt-20" threshold={0.2}>
          {/* The 45° guide: a square box with its diagonal drawn, behind the stones. */}
          <svg
            aria-hidden="true"
            className="stair-line pointer-events-none absolute hidden lg:block"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <line x1="0" y1="0" x2="100" y2="100" pathLength={1} />
          </svg>

          <ol className="relative">
            {help.steps.map((item, i) => (
              <li
                key={item.title}
                className="stair-step rv relative grid grid-cols-[auto_1fr] gap-x-5 pb-10 last:pb-0 sm:gap-x-7 lg:pb-0"
                style={{ ...step(i + 1), "--n": i } as CSSProperties}
              >
                <div className="flex w-12 flex-col items-center sm:w-16">
                  <span className="font-display text-[3.25rem] leading-none font-semibold tracking-[-0.03em] text-text sm:text-[4rem]">
                    {i + 1}
                  </span>
                  <span aria-hidden="true" className="mt-3 size-3 rotate-45 bg-accent" />
                  {/* Phones: a straight guide between steps. */}
                  {i < help.steps.length - 1 ? (
                    <span aria-hidden="true" className="mt-3 w-px flex-1 bg-border lg:hidden" />
                  ) : null}
                </div>
                <div className="max-w-[30rem] pt-1.5">
                  <h3 className="text-[length:var(--text-h3)] leading-[1.2] tracking-[-0.015em]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-lg text-muted">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="stair-cta rv mt-12 lg:mt-4" style={step(help.steps.length + 1)}>
            <Button href={wa} external={wa.startsWith("http")} dataPrimaryCta>
              {dict.hero.cta}
            </Button>
            <p className="mt-2 text-base text-muted">{dict.hero.reassurance}</p>
          </div>
        </InView>
      </div>
    </section>
  );
}
