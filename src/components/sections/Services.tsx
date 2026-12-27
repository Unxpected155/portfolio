import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InView } from "@/components/motion/InView";
import type { Dictionary, Lang } from "@/content/types";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * "¿Qué necesitas resolver?": the three services as an editorial list, not a
 * grid of cards. The service name is the one loud thing in each row; the
 * client's own words for the problem (the pain) sit above it, small and muted,
 * and the whole row links to its page. On hover the link turns grana, its arrow
 * moves, and the line under the row draws in from the left.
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
                className="service-row rv group relative grid py-8 sm:py-10 lg:grid-cols-[6fr_5fr_auto] lg:items-baseline lg:gap-x-10"
                style={step(i)}
              >
                <p className="text-base text-muted lg:col-span-3">{item.pain}</p>
                <h3 className="mt-2 text-[length:var(--text-h2)] font-semibold leading-[1.12] tracking-[-0.02em] text-text">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-[40ch] text-base text-muted lg:mt-0">{item.body}</p>
                <span className="mt-2 inline-flex min-h-12 items-center gap-2 text-base text-muted transition-colors duration-200 group-hover:text-accent group-focus-visible:text-accent lg:mt-0">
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
