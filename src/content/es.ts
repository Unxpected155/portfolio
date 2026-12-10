import type { Dictionary } from "./types";

export const es: Dictionary = {
  name: "Gabriel Porras Brenes",
  nav: {
    work: "Proyectos",
    about: "Sobre mí",
    contact: "Contacto",
  },
  hero: {
    eyebrow: "Ingeniero de Software · Seguridad de Aplicaciones",
    role: "Ingeniero de Software · Seguridad de Aplicaciones",
    tagline: "Software con excelencia, de la idea a la realidad.",
    capabilities: ["Apps web seguras", "Landing pages", "Sitios que destacan"],
    ctaPrimary: "Ver proyectos",
    ctaSecondary: "Descargar CV",
    scroll: "Scroll",
  },
  about: {
    label: "Sobre mí",
    heading: "Convierto ideas en software que la gente usa.",
    body: [
      "Soy ingeniero de software full-stack. Construyo productos digitales de punta a punta, del frontend a la nube, cuidando que cada detalle funcione: rápido, seguro y bien hecho.",
      "Me mueve la excelencia. Me gusta tomar una idea, entenderla a fondo y convertirla en algo real, sin atajos ni cabos sueltos.",
    ],
  },
  pillars: {
    label: "Cómo trabajo",
    heading: "Un solo criterio, cuatro frentes.",
    items: [
      {
        key: "Frontend",
        title: "Frontend",
        body: "Interfaces rápidas y accesibles con React, Next.js y Tailwind. Animación con criterio, no por adorno.",
        points: ["Componentes accesibles", "Diseño responsive", "Rendimiento primero"],
      },
      {
        key: "Backend",
        title: "Backend",
        body: "APIs y servicios en Node.js y Spring Boot. Contratos claros y datos consistentes, de punta a punta.",
        points: ["APIs REST", "Autenticación segura", "Modelado de datos"],
      },
      {
        key: "Seguridad",
        title: "Seguridad",
        body: "Application security real: SAST/SCA, security gates y TLS. El código sale endurecido, no solo funcionando.",
        points: ["Snyk · SonarQube", "Security gates en CI/CD", "TLS · JWT"],
      },
      {
        key: "DevOps",
        title: "DevOps",
        body: "Docker, Git y pipelines que bloquean lo vulnerable antes de producción. Entrega continua y confiable.",
        points: ["Docker", "CI/CD", "Observabilidad"],
      },
    ],
  },
  projects: {
    label: "Proyectos",
    heading: "Cosas que he construido.",
    intro: "Una selección de proyectos donde uní diseño, código y propósito.",
    viewCase: "Ver caso",
    liveDemo: "Ver sitio",
    code: "Código",
  },
  stack: {
    label: "Stack",
    heading: "Herramientas con las que trabajo.",
    groups: [
      { title: "Lenguajes", items: ["TypeScript", "JavaScript", "Java", "SQL"] },
      { title: "Frontend", items: ["React", "Next.js", "Tailwind"] },
      { title: "Backend", items: ["Node.js", "Spring Boot", "REST APIs"] },
      { title: "DevOps", items: ["Docker", "Git/GitHub", "CI/CD"] },
      {
        title: "Seguridad",
        note: "SAST · SCA · contenedores",
        accent: true,
        items: [
          "Snyk",
          "SonarQube",
          "Apiiro",
          "Spring Security",
          "JWT",
          "TLS",
          "CI/CD seguro",
        ],
      },
    ],
  },
  lab: {
    label: "Lab",
    heading: "Seguridad que puedes ver.",
    intro:
      "Esto es una aplicación y sus cuatro defensas. Apaga una y mira qué se cuela: el riesgo responde al instante, en lenguaje claro.",
    stateSafe: "Protegido",
    stateExposed: "Expuesto",
    vectorOne: "vector abierto",
    vectorMany: "vectores abiertos",
    legendSafe: "Cuatro defensas en su lugar.",
    legendOne: "Un vector llega a producción.",
    legendMany: "{n} vectores llegan a producción.",
    badgeOn: "activa",
    badgeOff: "expuesta",
    defenses: [
      {
        label: "Sanitización",
        tech: "frena XSS",
        consequence:
          "Sin ella, un script malicioso llega al navegador de otro usuario.",
      },
      {
        label: "Límite de peticiones",
        tech: "frena fuerza bruta",
        consequence: "Sin él, un bot prueba miles de contraseñas por minuto.",
      },
      {
        label: "Consultas parametrizadas",
        tech: "frena inyección SQL",
        consequence:
          "Sin ellas, una entrada manipulada lee toda la base de datos.",
      },
      {
        label: "Bóveda de secretos",
        tech: "frena fuga de secretos",
        consequence: "Sin ella, las claves quedan expuestas en el código.",
      },
    ],
    hint: "Apaga una defensa para ver qué se cuela.",
    hintSafe: "Así entrego: cada defensa en su lugar, cero vectores abiertos.",
    hintExposed: "Vuelve a encender las defensas para sellar cada vector.",
    dialLabel:
      "Instrumento de confianza: cuatro defensas que puedes apagar y encender.",
    caption: "Las mismas defensas que aplico en producción.",
  },
  experience: {
    label: "Experiencia",
    heading: "Mi recorrido.",
    items: [
      {
        period: "2026",
        role: "Ing. en Software (graduado)",
        summary: "Bachillerato en Ingeniería de Software, Universidad Cenfotec.",
      },
      {
        period: "2025 — Presente",
        role: "Ingeniero Full Stack · Hardening de Aplicaciones (AppSec) — Babel",
        summary:
          "Seguridad de aplicaciones en software empresarial a gran escala. Remedié más de 1,000 vulnerabilidades (SAST/SCA) en ~50 aplicaciones y servicios, principalmente en Node.js, e integré security gates en 15 pipelines de CI/CD que bloquean builds vulnerables antes de producción. Me apoyo en Kubernetes, Grafana y OpenAPI para orquestación, observabilidad y documentación de APIs.",
      },
      {
        period: "2024",
        role: "Ingeniero Full-Stack Freelance",
        summary:
          "MVP móvil de punta a punta para un cliente de eventos (descubrimiento, invitaciones y check-ins), con APIs REST, autenticación segura y mapas. Ciclos de diseño, iteración y validación directo con el cliente.",
      },
    ],
    awards: [
      "3.er lugar · ExpoCenfo 2025 — MediAmigo",
      "3.er lugar · ExpoCenfo 2023 — QuitSmoke",
    ],
  },
  contact: {
    label: "Contacto",
    heading: "Trabajemos",
    headingAccent: "juntos",
    body: "Estoy disponible para proyectos freelance. Cuéntame qué tienes en mente.",
    ctaLabel: "Escríbeme",
    availability: "Disponible para freelance",
    copy: "Copiar",
    copied: "¡Copiado!",
  },
  footer: {
    builtWith: "Hecho con Next.js, Tailwind y GSAP",
    rights: "Todos los derechos reservados.",
  },
  meta: {
    title: "Gabriel Porras — Ingeniero de Software · Seguridad de Aplicaciones",
    description:
      "Ingeniero de software enfocado en seguridad de aplicaciones (AppSec). Construyo y aseguro productos de punta a punta, con foco en calidad y rendimiento.",
  },
  a11y: {
    skipToContent: "Saltar al contenido",
    backToTop: "Volver arriba",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },
  notFound: {
    title: "Página no encontrada",
    body: "La página que buscas no existe o fue movida.",
    cta: "Volver al inicio",
  },
  caseStudy: {
    back: "Proyectos",
    challenge: "El reto",
    howItWorks: "Cómo funciona",
    flowNote: "De una frase escrita a un recordatorio en voz, de punta a punta.",
    features: "Qué hace",
    gallery: "El dispositivo",
    details: "Detalles",
    role: "Rol",
    year: "Año",
    recognition: "Reconocimiento",
    stack: "Stack",
    repo: "Ver repositorio",
  },
};
