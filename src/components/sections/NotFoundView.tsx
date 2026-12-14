import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getDictionary } from "@/content/dictionaries";
import type { Lang } from "@/content/types";
import { whatsappHref } from "@/lib/site";

/**
 * The branded 404: "4◆4", where the zero is the brand's stone. It drops into
 * its place and settles (a rigid material: no bounce), then its halo breathes.
 * Below, a plain way back and the pages that do exist.
 */
export function NotFoundView({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);
  const c = dict.notFound;
  return (
    <section className="nf mx-auto flex min-h-svh max-w-[1200px] flex-col justify-center px-6 pt-28 pb-20">
      <p aria-hidden="true" className="nf-code">
        <span>4</span>
        <span className="nf-stone-slot">
          <span className="nf-halo" />
          <span className="nf-stone" />
        </span>
        <span>4</span>
      </p>
      <h1 className="enter mt-10 max-w-[18ch] text-[length:var(--text-h1)] leading-[1.06] tracking-[-0.03em]" style={{ "--i": 1 } as CSSProperties}>
        <span className="sr-only">404. </span>
        {c.title}
      </h1>
      <p className="enter mt-5 max-w-[46ch] text-lg leading-relaxed text-muted" style={{ "--i": 2 } as CSSProperties}>
        {c.body}
      </p>
      <div className="enter mt-9" style={{ "--i": 3 } as CSSProperties}>
        <Button href={`/${lang}`} variant="secondary">
          {c.cta}
        </Button>
      </div>
      <nav aria-label={c.elsewhere} className="enter mt-14 border-t border-border pt-8" style={{ "--i": 4 } as CSSProperties}>
        <p className="text-sm font-semibold text-faint">{c.elsewhere}</p>
        <ul className="mt-3 grid gap-x-10 sm:grid-cols-3">
          {dict.services.items.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/${lang}/servicios/${s.slug}`}
                className="group flex min-h-12 items-center gap-2 font-semibold text-text transition-colors hover:text-accent"
              >
                {s.title}
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <a
          href={whatsappHref(lang)}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-4 inline-block py-3 text-muted underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-text"
        >
          {c.talk}
          <ArrowUpRight className="ml-1.5 inline size-4 align-[-0.1em]" aria-hidden="true" />
        </a>
      </nav>
    </section>
  );
}
