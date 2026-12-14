import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export function generateStaticParams() {
  return [{ lang: "es" }, { lang: "en" }];
}

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Gabriel Porras";

const COPY = {
  es: { line: "Páginas web, sistemas a la medida y automatizaciones con IA", place: "Para negocios en Costa Rica" },
  en: { line: "Websites, custom systems and AI automations", place: "For businesses in Costa Rica" },
};

/** The share card: deep black, the grana stone, the name and what he does. */
export default async function OgImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = lang === "en" ? COPY.en : COPY.es;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(circle at 85% 20%, rgba(197,27,50,0.35), #0b0b0b 55%)",
          color: "#f4efe8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ width: 34, height: 34, background: "#c51b32", transform: "rotate(45deg)" }} />
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>Gabriel Porras</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 62, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1040 }}>{t.line}</div>
          <div style={{ fontSize: 32, color: "#b9b2aa" }}>{`${t.place} · gabrielporrasdev.com`}</div>
        </div>
      </div>
    ),
    size,
  );
}
