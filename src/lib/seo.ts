import type { Lang } from "@/content/types";

/** The canonical domain. Every canonical, hreflang, sitemap and structured-data URL builds on it. */
export const SITE_URL = "https://gabrielporrasdev.com";

/** Canonical plus hreflang (es, en, and Spanish as the default) for a path shared by both languages. */
export function alternatesFor(lang: Lang, path = "") {
  return {
    canonical: `/${lang}${path}`,
    languages: { es: `/es${path}`, en: `/en${path}`, "x-default": `/es${path}` },
  };
}
