"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { LayoutDashboard, Server, ShieldCheck, GitBranch } from "lucide-react";

// react-bits components are client-only (canvas / WebGL + GSAP). Skip SSR.
const Particles = dynamic(() => import("@/components/Particles"), { ssr: false });
const TextType = dynamic(() => import("@/components/TextType"), { ssr: false });
const SplitText = dynamic(() => import("@/components/SplitText"), { ssr: false });
const DustPillars3D = dynamic(
  () => import("@/components/motion/DustPillars3D").then((m) => m.DustPillars3D),
  { ssr: false },
);

const ACCENT = "#3b82f6";

// Small media-query hook (SSR-safe: starts false, resolves after mount).
function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(max-width: 768px)");
    const on = () => setMobile(q.matches);
    on();
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);
  return mobile;
}

const PILLARS = [
  {
    key: "Frontend",
    // Glyph the dust re-forms into (sampled as a silhouette). Icon, not word.
    glyph: "🖥",
    Icon: LayoutDashboard,
    title: "Frontend",
    body: "Interfaces rápidas y accesibles con React, Next.js y Tailwind. Animación con criterio, no por adorno.",
    points: ["Componentes accesibles", "Diseño responsive", "Rendimiento primero"],
  },
  {
    key: "Backend",
    glyph: "🗄",
    Icon: Server,
    title: "Backend",
    body: "APIs y servicios en Node.js y Spring Boot. Contratos claros, datos consistentes, de punta a punta.",
    points: ["APIs REST", "Autenticación segura", "Modelado de datos"],
  },
  {
    key: "Seguridad",
    glyph: "🛡",
    Icon: ShieldCheck,
    title: "Seguridad",
    body: "Application security real: SAST/SCA, security gates y TLS. El código sale endurecido, no solo funcionando.",
    points: ["Snyk · SonarQube", "Security gates en CI/CD", "TLS · JWT"],
  },
  {
    key: "DevOps",
    glyph: "⚙",
    Icon: GitBranch,
    title: "DevOps",
    body: "Docker, Git y pipelines que bloquean lo vulnerable antes de producción. Entrega continua y confiable.",
    points: ["Docker", "CI/CD", "Observabilidad"],
  },
];

export default function LabPage() {
  const isMobile = useIsMobile();

  return (
    <main className="relative">
      {/* Persistent dust: a single low-cost WebGL field fixed behind everything. */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <Particles
          particleCount={isMobile ? 70 : 220}
          particleColors={[ACCENT, "#60a5fa", "#e5e7eb"]}
          particleBaseSize={isMobile ? 60 : 90}
          particleSpread={12}
          speed={0.18}
          drift="up"
          driftSpeed={0.3}
          glow={isMobile ? 0 : 0.35}
          twinkle={isMobile ? 0 : 0.25}
          connections={!isMobile}
          connectionDistance={18}
          moveParticlesOnHover={false}
          opacity={isMobile ? 0.4 : 0.55}
          pixelRatio={isMobile ? 1 : undefined}
          className="h-full w-full"
        />
      </div>

      {/* ---------------- HERO ---------------- */}
      <section className="relative mx-auto flex min-h-[100svh] max-w-5xl flex-col justify-center overflow-hidden px-6 py-24 md:px-10">
        <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-500">
          Prototipo · react-bits · no es el sitio real
        </p>

        <SplitText
          text="Ingeniería de software"
          tag="h1"
          effect="rise"
          splitType="chars"
          accentColor={ACCENT}
          textAlign="left"
          className="text-4xl font-semibold leading-[1.05] tracking-tight text-neutral-50 sm:text-6xl md:text-7xl"
        />
        <SplitText
          text="con excelencia."
          tag="h1"
          effect="rise"
          splitType="chars"
          delay={30}
          textAlign="left"
          className="text-4xl font-semibold leading-[1.05] tracking-tight text-neutral-400 sm:text-6xl md:text-7xl"
        />

        {/* Agent-typing line: the IA as a tool, you decide. */}
        <div className="mt-10 flex items-center gap-3 font-mono text-sm text-neutral-300 sm:text-base">
          <span
            aria-hidden
            className="inline-flex h-2 w-2 flex-none rounded-full"
            style={{ backgroundColor: ACCENT, boxShadow: `0 0 12px ${ACCENT}` }}
          />
          <TextType
            as="span"
            prefix="agente › "
            prefixColor="#6b7280"
            text={[
              "diseñando la interfaz con tu criterio",
              "generando componentes accesibles",
              "endureciendo el pipeline de CI/CD",
              "tú decides, la IA ejecuta",
            ]}
            typingSpeed={55}
            deletingSpeed={28}
            pauseDuration={1600}
            typeEffect="fade"
            mistakes={1}
            cursorStyle="block"
            cursorColor={ACCENT}
            startOnVisible
          />
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <a
            href="#pilares"
            className="rounded-full bg-neutral-50 px-6 py-3 text-sm font-medium text-neutral-950 transition-colors hover:bg-white"
          >
            Ver los pilares
          </a>
          <a
            href="#pilares"
            className="rounded-full border border-neutral-700 px-6 py-3 text-sm font-medium text-neutral-200 transition-colors hover:border-neutral-500"
          >
            Cómo trabajo
          </a>
        </div>

        <div className="mt-16 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-600">
          <span aria-hidden className="lab-bounce">↓</span> Scrollea para ver el polvo formar cada pilar
        </div>
      </section>

      {/* ---------------- PILLARS (scroll-driven 3D dust morph) ---------------- */}
      <div id="pilares">
        <DustPillars3D
          pillars={PILLARS}
          eyebrow="Cómo trabajo · prototipo 3D"
          heading="Un solo polvo, cuatro pilares."
        />
      </div>

      {/* Tail so the last pillar can settle before the section ends. */}
      <section className="relative mx-auto max-w-5xl px-6 py-32 text-center md:px-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-600">
          El mismo polvo, cuatro formas · prototipo 3D (point cloud · WebGL2)
        </p>
      </section>

      <style jsx global>{`
        @keyframes labBounce {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(4px);
          }
        }
        .lab-bounce {
          display: inline-block;
          animation: labBounce 1.6s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .lab-bounce {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}
