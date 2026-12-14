import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NotFoundView } from "@/components/sections/NotFoundView";
import { getDictionary, isLang, locales } from "@/content/dictionaries";
import type { Lang } from "@/content/types";

/**
 * Static copy of the 404 in each language (out/es/404.html, out/en/404.html).
 * Cloudflare serves the nearest 404.html for any missing path ("404-page" in
 * wrangler.jsonc), so /en/anything gets the English one.
 */
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const dict = getDictionary(isLang(lang) ? lang : "es");
  return { title: `404 · ${dict.notFound.title}`, robots: { index: false, follow: true } };
}

export default async function NotFoundPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <NotFoundView lang={lang as Lang} />;
}
