import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { getDictionary, isLang, locales } from "@/content/dictionaries";
import type { Lang } from "@/content/types";
import { whatsappHref } from "@/lib/site";
import { WebServicePage } from "@/components/services/WebServicePage";
import { webService } from "@/content/services/pagina-web";
import { SystemServicePage } from "@/components/services/SystemServicePage";
import { systemService } from "@/content/services/sistema";
import { AutomationServicePage } from "@/components/services/AutomationServicePage";
import { automationService } from "@/content/services/automatizaciones";

const SITE_URL = "https://gabrielporrasdev.com";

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
  if (slug === "automatizaciones-ia") {
    const c = automationService[found.lang];
    return {
      title: c.metaTitle,
      description: c.metaDescription,
      alternates: { languages: { es: "/es/servicios/automatizaciones-ia", en: "/en/servicios/automatizaciones-ia" } },
    };
  }
  if (slug === "sistema-a-la-medida") {
    const c = systemService[found.lang];
    return {
      title: c.metaTitle,
      description: c.metaDescription,
      alternates: { languages: { es: "/es/servicios/sistema-a-la-medida", en: "/en/servicios/sistema-a-la-medida" } },
    };
  }
  if (slug === "pagina-web") {
    const c = webService[found.lang];
    return {
      title: c.metaTitle,
      description: c.metaDescription,
      alternates: { languages: { es: "/es/servicios/pagina-web", en: "/en/servicios/pagina-web" } },
    };
  }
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

  if (slug === "automatizaciones-ia") {
    const c = automationService[found.lang];
    const jsonLd = [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: c.title,
        description: c.metaDescription,
        serviceType: c.title,
        areaServed: { "@type": "Country", name: "Costa Rica" },
        url: `${SITE_URL}/${found.lang}/servicios/automatizaciones-ia`,
        provider: { "@type": "Person", name: dict.name, url: `${SITE_URL}/${found.lang}` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: c.packages.heading,
          itemListElement: c.packages.items.map((pk) => ({
            "@type": "Offer",
            name: `${c.title} · ${pk.name}`,
            description: pk.features.join(" "),
          })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: c.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ];
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <AutomationServicePage lang={found.lang} c={c} back={dict.services.back} />
      </>
    );
  }

  if (slug === "sistema-a-la-medida") {
    const c = systemService[found.lang];
    const jsonLd = [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: c.title,
        description: c.metaDescription,
        serviceType: c.title,
        areaServed: { "@type": "Country", name: "Costa Rica" },
        url: `${SITE_URL}/${found.lang}/servicios/sistema-a-la-medida`,
        provider: { "@type": "Person", name: dict.name, url: `${SITE_URL}/${found.lang}` },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: c.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ];
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <SystemServicePage lang={found.lang} c={c} back={dict.services.back} />
      </>
    );
  }

  if (slug === "pagina-web") {
    const c = webService[found.lang];
    // Structured data for Google and AI answers: the service and its questions.
    const jsonLd = [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: c.title,
        description: c.metaDescription,
        serviceType: c.title,
        areaServed: { "@type": "Country", name: "Costa Rica" },
        url: `${SITE_URL}/${found.lang}/servicios/pagina-web`,
        provider: { "@type": "Person", name: dict.name, url: `${SITE_URL}/${found.lang}` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: c.packages.heading,
          itemListElement: c.packages.items.map((pk) => ({
            "@type": "Offer",
            name: `${c.title} · ${pk.name}`,
            description: `${pk.for} ${pk.features.join(" ")}`,
          })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: c.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ];
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <WebServicePage lang={found.lang} c={c} back={dict.services.back} />
      </>
    );
  }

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
