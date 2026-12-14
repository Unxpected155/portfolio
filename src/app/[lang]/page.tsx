import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/sections/Hero";
import { Help } from "@/components/sections/Help";
import { Work } from "@/components/sections/Work";
import { Services } from "@/components/sections/Services";
import { Contact } from "@/components/sections/Contact";
import { getDictionary, isLang } from "@/content/dictionaries";
import type { Lang } from "@/content/types";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { site, whatsappHref } from "@/lib/site";
import { SITE_URL, alternatesFor } from "@/lib/seo";
import { StoneIntro } from "@/components/motion/StoneIntro";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { alternates: alternatesFor(isLang(lang) ? lang : "es") };
}

/** Who he is and what he offers, as one connected graph for Google and AI answers. */
function homeJsonLd(lang: Lang, dict: ReturnType<typeof getDictionary>) {
  const person = `${SITE_URL}/#person`;
  const business = `${SITE_URL}/#business`;
  const address = { "@type": "PostalAddress", addressLocality: "San José", addressCountry: "CR" };
  const sameAs = [site.social.linkedin, site.social.github];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": person,
        name: "Gabriel Porras Brenes",
        alternateName: "Gabriel Porras",
        jobTitle: lang === "es" ? "Ingeniero de software" : "Software engineer",
        url: SITE_URL,
        email: `mailto:${site.email}`,
        address,
        knowsLanguage: ["es", "en"],
        sameAs,
      },
      {
        "@type": "ProfessionalService",
        "@id": business,
        name: "Gabriel Porras",
        url: `${SITE_URL}/${lang}`,
        description: dict.meta.description,
        founder: { "@id": person },
        email: site.email,
        telephone: `+${site.whatsapp.number}`,
        address,
        areaServed: { "@type": "Country", name: "Costa Rica" },
        availableLanguage: ["es", "en"],
        image: `${SITE_URL}/${lang}/opengraph-image`,
        sameAs,
        makesOffer: dict.services.items.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.body,
            url: `${SITE_URL}/${lang}/servicios/${s.slug}`,
          },
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Gabriel Porras",
        inLanguage: ["es", "en"],
        publisher: { "@id": business },
      },
    ],
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const typedLang = lang as Lang;
  const dict = getDictionary(typedLang);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd(typedLang, dict)).replace(/</g, "\\u003c") }}
      />
      <StoneIntro lang={typedLang} />
      <Hero lang={typedLang} dict={dict} />
      <Services lang={typedLang} dict={dict} />
      <Work lang={typedLang} dict={dict} />
      <Help lang={typedLang} dict={dict} />
      <Contact lang={typedLang} dict={dict} />
      <MobileCtaBar href={whatsappHref(typedLang)} label={dict.hero.cta} />
    </>
  );
}
