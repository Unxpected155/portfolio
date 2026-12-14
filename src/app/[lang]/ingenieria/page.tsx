import type { Metadata } from "next";
import { alternatesFor } from "@/lib/seo";
import { notFound } from "next/navigation";
import { Engineering } from "@/components/sections/Engineering";
import { getDictionary, isLang, locales } from "@/content/dictionaries";
import type { Lang } from "@/content/types";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = getDictionary((isLang(lang) ? lang : "es") as Lang);
  return {
    title: dict.engineering.metaTitle,
    description: dict.engineering.metaDescription,
    alternates: alternatesFor(isLang(lang) ? lang : "es", "/ingenieria"),
  };
}

export default async function EngineeringPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const typedLang = lang as Lang;
  return <Engineering lang={typedLang} dict={getDictionary(typedLang)} />;
}
