import type { Metadata } from "next";
import { TrackClicks } from "@/components/analytics/TrackClicks";
import { site } from "@/lib/site";
import { notFound } from "next/navigation";
import { Atkinson_Hyperlegible_Next, Figtree } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { introInitScript, motionInitScript, themeInitScript } from "@/lib/motionInit";
import { BackToTop } from "@/components/motion/BackToTop";
import { TransitionProvider } from "@/components/motion/TransitionProvider";
import { RouteFrame } from "@/components/motion/RouteFrame";
import { getDictionary, isLang, locales } from "@/content/dictionaries";
import type { Lang } from "@/content/types";
import { SITE_URL } from "@/lib/seo";

// Titulares: Figtree (la misma letra del logotipo). Texto: Atkinson Hyperlegible Next.
const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
  variable: "--font-figtree",
  display: "swap",
});

const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin", "latin-ext"],
  // Variable font: one file, any weight from 200 to 800 (navigation uses 600).
  variable: "--font-atkinson",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = getDictionary(isLang(lang) ? lang : "es");
  return {
    metadataBase: new URL(SITE_URL),
    title: dict.meta.title,
    description: dict.meta.description,
    applicationName: "Gabriel Porras",
    authors: [{ name: "Gabriel Porras", url: SITE_URL }],
    openGraph: {
      type: "website",
      siteName: "Gabriel Porras",
      locale: lang === "en" ? "en_US" : "es_CR",
      alternateLocale: lang === "en" ? ["es_CR"] : ["en_US"],
    },
    twitter: { card: "summary_large_image" },
    formatDetection: { telephone: false },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const typedLang = lang as Lang;
  const dict = getDictionary(typedLang);

  return (
    <html
      lang={typedLang}
      data-scroll-behavior="smooth"
      data-theme="dark"
      suppressHydrationWarning
      className={`${figtree.variable} ${atkinson.variable} ${GeistMono.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript + motionInitScript + introInitScript }} />
        {site.umami.websiteId ? (
          <script
            defer
            src="https://cloud.umami.is/script.js"
            data-website-id={site.umami.websiteId}
            data-domains={site.umami.domain}
          />
        ) : null}
      </head>
      <body className="flex min-h-full flex-col antialiased">
        <noscript>
          <style
            dangerouslySetInnerHTML={{ __html: ".anim-hidden{opacity:1}.pl-root{display:none}" }}
          />
        </noscript>
        <a href="#main-content" className="skip-link">
          {dict.a11y.skipToContent}
        </a>
        <SmoothScroll />
        <TrackClicks />
        <TransitionProvider>
          <Header lang={typedLang} dict={dict} />
          <main id="main-content" className="flex-1">
            <RouteFrame>{children}</RouteFrame>
          </main>
          <Footer lang={typedLang} dict={dict} />
          <BackToTop label={dict.a11y.backToTop} />
        </TransitionProvider>
      </body>
    </html>
  );
}
