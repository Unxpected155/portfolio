import type { Metadata } from "next";
import { alternatesFor } from "@/lib/seo";
import { historiaMeta } from "@/content/seo";
import { notFound } from "next/navigation";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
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
  const meta = historiaMeta[isLang(lang) ? lang : "es"];
  return {
    title: meta.title,
    description: meta.description,
    alternates: alternatesFor(isLang(lang) ? lang : "es", "/historia"),
  };
}

/** "Mi historia" on its own page: the story, the "mí → ti" pause, then the contact. */
export default async function StoryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const typedLang = lang as Lang;
  const dict = getDictionary(typedLang);
  return (
    <div className="pt-16 sm:pt-20">
      <About dict={dict} />
      <Contact lang={typedLang} dict={dict} />
    </div>
  );
}
