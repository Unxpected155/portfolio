"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import type { Dictionary, Lang } from "@/content/types";

/**
 * The band above the footer for technical teams: its own row, a heading, one
 * line on what they will find and an outlined button (never grana: "Hablemos"
 * stays the page's only grana action). Hidden on the technical page itself.
 */
export function TechPrompt({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const pathname = usePathname();
  if (pathname?.includes("/ingenieria")) return null;
  return (
    <section aria-labelledby="tech-band-heading" className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="max-w-[60ch]">
          <h2
            id="tech-band-heading"
            className="font-display text-[length:var(--text-h3)] font-medium tracking-[-0.01em] text-text"
          >
            {dict.footer.techPrompt}
          </h2>
          <p className="mt-2 text-base text-muted">{dict.footer.techBody}</p>
        </div>
        <Link
          href={`/${lang}/ingenieria`}
          className="group inline-flex min-h-14 w-fit flex-none items-center justify-center gap-2.5 rounded-lg border-[1.5px] border-text px-7 py-4 text-base font-bold leading-tight tracking-[0.01em] text-text transition-[background-color,color,transform] duration-[120ms] ease-[var(--ease-on-screen)] hover:bg-text hover:text-bg active:scale-[0.97]"
        >
          {dict.footer.techLink}
          <ArrowRight
            className="size-4 transition-transform duration-200 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
