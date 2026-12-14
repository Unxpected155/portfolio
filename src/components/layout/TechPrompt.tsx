"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary, Lang } from "@/content/types";

/** The footer's link to the technical profile; hidden on that page itself. */
export function TechPrompt({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const pathname = usePathname();
  if (pathname?.includes("/ingenieria")) return null;
  return (
    <p className="text-base text-muted">
      {dict.footer.techPrompt}{" "}
      <Link
        href={`/${lang}/ingenieria`}
        className="inline-flex min-h-11 items-center font-semibold text-text underline decoration-accent decoration-2 underline-offset-[5px] transition-colors duration-[120ms] hover:text-accent"
      >
        {dict.footer.techLink}
      </Link>
    </p>
  );
}
