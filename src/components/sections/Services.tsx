import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InView } from "@/components/motion/InView";
import type { Dictionary, Lang } from "@/content/types";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * "¿Qué necesitas resolver?": the three services as an editorial list, not a
 * grid of cards. Each row leads with the client's own words for the problem
 * (the pain), then names the service, and the whole row links to its page.
 * On hover the row's diamond turns grana and the arrow moves; the line under
 * the row draws in from the left.
 */
export function Services({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const { services } = dict;

  return (
    <section id="servicios" className="border-t border-border scroll-mt-20 py-[var(--space-section)]">
      <div className="mx-auto max-w-[1200px] px-6">
        <InView>
          <p className="rv flex items-center gap-3 text-base font-semibold text-muted" style={step(0)}>
            <span aria-hidden="true" className="size-2 rotate-45 bg-accent" />
            {services.label}
          </p>
          <h2
            className="rv mt-4 max-w-[18ch] text-[length:var(--text-h1)] leading-[1.06] tracking-[-0.03em]"
            style={step(1)}
          >
            {services.heading}
          </h2>
        </InView>

        <ol className="mt-12 border-t border-border sm:mt-16">
          {services.items.map((item, i) => (
            <InView as="li" key={item.slug} threshold={0.3}>
              <Link
                href={`/${lang}/servicios/${item.slug}`}
                className="service-row rv group relative grid gap-3 py-8 sm:py-10 lg:grid-cols-[3.5rem_5fr_6fr_auto] lg:items-baseline lg:gap-10"
                style={step(i)}
              >
                <span className="text-sm font-semibold tabular-nums text-muted" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-[length:var(--text-h2)] font-semibold leading-[1.12] tracking-[-0.02em] text-text">
                  {item.pain}
                </span>
                <span className="max-w-[40ch]">
                  <span className="flex items-center gap-3 text-lg font-semibold text-text">
                    <span
                      aria-hidden="true"
                      className="size-2 flex-none rotate-45 bg-muted transition-colors duration-200 group-hover:bg-accent"
                    />
                    {item.title}
                  </span>
                  <span className="mt-2 block text-base text-muted">{item.body}</span>
                </span>
                <span className="inline-flex min-h-12 items-center gap-2 font-semibold text-text transition-colors duration-200 group-hover:text-accent">
                  {services.more}
                  <ArrowRight
                    className="size-4 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </InView>
          ))}
        </ol>

        <InView>
          <p className="rv mt-10 flex max-w-[52ch] gap-3 text-base text-muted" style={step(0)}>
            <span aria-hidden="true" className="mt-[0.55em] size-2 flex-none rotate-45 bg-accent" />
            {services.care}
          </p>
        </InView>
      </div>
    </section>
  );
}
