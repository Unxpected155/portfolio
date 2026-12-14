import type { Lang } from "@/content/types";

const COPY = {
  es: { line: "Hablas directo conmigo.", alt: "Gabriel Porras, con lentes y camiseta oscura, sonriendo con las manos juntas" },
  en: { line: "You talk to me directly.", alt: "Gabriel Porras, in glasses and a dark T-shirt, smiling with his hands together" },
};

/**
 * Gabriel's portrait on the right of a service page's first screen (computer only):
 * the person who answers the WhatsApp, beside the button. On phones the text
 * keeps the whole screen and the face appears again by the closing invitation.
 */
export function ServicePortrait({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <figure className="enter absolute top-1/2 right-6 hidden w-[min(30vw,340px)] -translate-y-1/2 lg:block" style={{ "--i": 3 } as React.CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, already sized */}
      <img
        src="/images/gabriel/retrato.webp"
        alt={t.alt}
        width={864}
        height={1152}
        fetchPriority="low"
        className="w-full rounded-lg object-cover"
      />
      <figcaption className="mt-4 flex items-center gap-3 text-base font-semibold text-text">
        <span aria-hidden="true" className="size-2 rotate-45 bg-accent" />
        {t.line}
      </figcaption>
    </figure>
  );
}
