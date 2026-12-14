import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { getDictionary, isLang, locales } from "@/content/dictionaries";
import type { Lang } from "@/content/types";
import { whatsappHref } from "@/lib/site";

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    getDictionary(lang as Lang).services.items.map((item) => ({ lang, slug: item.slug })),
  );
}

function find(lang: string, slug: string) {
  if (!isLang(lang)) return null;
  const dict = getDictionary(lang as Lang);
  const item = dict.services.items.find((s) => s.slug === slug);
  return item ? { dict, item, lang: lang as Lang } : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const found = find(lang, slug);
  if (!found) return {};
  return {
    title: `${found.item.title} · Gabriel Porras`,
    description: found.item.body,
    // Provisional until each service page is written in full.
    robots: { index: false },
    alternates: { languages: { es: `/es/servicios/${slug}`, en: `/en/servicios/${slug}` } },
  };
}

/** Provisional service page: the service in one screen and the WhatsApp button. */
export default async function ServicePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const found = find(lang, slug);
  if (!found) notFound();
  const { dict, item } = found;
  const wa = whatsappHref(found.lang);

  return (
    <section className="flex min-h-svh items-center pt-24 pb-16 sm:pt-28">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <Link
          href={`/${found.lang}#servicios`}
          className="group inline-flex min-h-12 items-center gap-2 font-semibold text-muted transition-colors hover:text-text"
        >
          <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden="true" />
          {dict.services.back}
        </Link>
        <p className="mt-10 flex items-center gap-3 text-base font-semibold text-muted">
          <span aria-hidden="true" className="size-2 rotate-45 bg-accent" />
          {dict.services.label}
        </p>
        <h1 className="mt-4 max-w-[18ch] text-[length:var(--text-display)] leading-[1.03] tracking-[-0.035em]">
          {item.title}
        </h1>
        <p className="mt-6 font-display text-[length:var(--text-h2)] font-semibold leading-[1.15] text-text">
          {item.pain}
        </p>
        <p className="mt-4 max-w-[46ch] text-lg text-muted">{item.body}</p>
        <p className="mt-8 max-w-[52ch] text-base text-muted">{dict.services.soonNote}</p>
        <div className="mt-8">
          <Button href={wa} external={wa.startsWith("http")} dataPrimaryCta>
            <WhatsAppIcon className="size-5" />
            {dict.hero.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
