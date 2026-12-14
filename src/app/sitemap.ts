import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

const SERVICES = ["pagina-web", "sistema-a-la-medida", "automatizaciones-ia"];

/** Every public page in both languages, each entry carrying its hreflang pair. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    ...SERVICES.map((s) => ({ path: `/servicios/${s}`, priority: 0.9 })),
    ...projects.filter((p) => p.caseStudy).map((p) => ({ path: `/work/${p.slug}`, priority: 0.6 })),
    { path: "/historia", priority: 0.5 },
    { path: "/ingenieria", priority: 0.5 },
  ];
  const lastModified = new Date();
  return paths.flatMap(({ path, priority }) =>
    (["es", "en"] as const).map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: { es: `${SITE_URL}/es${path}`, en: `${SITE_URL}/en${path}`, "x-default": `${SITE_URL}/es${path}` },
      },
    })),
  );
}
