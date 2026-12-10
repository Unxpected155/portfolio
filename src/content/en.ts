import type { Dictionary } from "./types";

export const en: Dictionary = {
  name: "Gabriel Porras Brenes",
  nav: {
    work: "Work",
    about: "About",
    contact: "Contact",
  },
  hero: {
    eyebrow: "Software Engineer · Application Security",
    role: "Software Engineer · Application Security",
    tagline: "Software with excellence, from idea to reality.",
    capabilities: ["Secure web apps", "Landing pages", "Standout websites"],
    ctaPrimary: "View work",
    ctaSecondary: "Download CV",
    scroll: "Scroll",
  },
  about: {
    label: "About",
    heading: "I turn ideas into software people use.",
    body: [
      "I'm a full-stack software engineer. I build digital products end to end, from the frontend to the cloud, making sure every detail works: fast, secure, and well crafted.",
      "Excellence is what drives me. I take an idea, understand it deeply, and turn it into something real, with no shortcuts and no loose ends.",
    ],
  },
  pillars: {
    label: "How I work",
    heading: "One standard, four fronts.",
    items: [
      {
        key: "Frontend",
        title: "Frontend",
        body: "Fast, accessible interfaces with React, Next.js and Tailwind. Animation with intent, never for decoration.",
        points: ["Accessible components", "Responsive design", "Performance first"],
      },
      {
        key: "Backend",
        title: "Backend",
        body: "APIs and services in Node.js and Spring Boot. Clear contracts and consistent data, end to end.",
        points: ["REST APIs", "Secure authentication", "Data modeling"],
      },
      {
        key: "Security",
        title: "Security",
        body: "Real application security: SAST/SCA, security gates and TLS. Code ships hardened, not just working.",
        points: ["Snyk · SonarQube", "Security gates in CI/CD", "TLS · JWT"],
      },
      {
        key: "DevOps",
        title: "DevOps",
        body: "Docker, Git and pipelines that block vulnerable builds before production. Continuous, reliable delivery.",
        points: ["Docker", "CI/CD", "Observability"],
      },
    ],
  },
  projects: {
    label: "Work",
    heading: "Things I've built.",
    intro: "A selection of projects where I brought design, code, and purpose together.",
    viewCase: "View case study",
    liveDemo: "Visit site",
    code: "Code",
  },
  stack: {
    label: "Stack",
    heading: "Tools I work with.",
    groups: [
      { title: "Languages", items: ["TypeScript", "JavaScript", "Java", "SQL"] },
      { title: "Frontend", items: ["React", "Next.js", "Tailwind"] },
      { title: "Backend", items: ["Node.js", "Spring Boot", "REST APIs"] },
      { title: "DevOps", items: ["Docker", "Git/GitHub", "CI/CD"] },
      {
        title: "Security",
        note: "SAST · SCA · containers",
        accent: true,
        items: [
          "Snyk",
          "SonarQube",
          "Apiiro",
          "Spring Security",
          "JWT",
          "TLS",
          "Secure CI/CD",
        ],
      },
    ],
  },
  lab: {
    label: "Lab",
    heading: "Security you can watch.",
    intro:
      "This is one app and its four defenses. Turn one off and watch what gets through: the risk responds instantly, in plain language.",
    stateSafe: "Protected",
    stateExposed: "Exposed",
    vectorOne: "vector open",
    vectorMany: "vectors open",
    legendSafe: "Four defenses in place.",
    legendOne: "One vector reaches production.",
    legendMany: "{n} vectors reach production.",
    badgeOn: "active",
    badgeOff: "exposed",
    defenses: [
      {
        label: "Sanitization",
        tech: "stops XSS",
        consequence:
          "Without it, malicious code reaches another user's browser.",
      },
      {
        label: "Rate limiting",
        tech: "stops brute force",
        consequence: "Without it, a bot tries thousands of passwords a minute.",
      },
      {
        label: "Parameterized queries",
        tech: "stops SQL injection",
        consequence: "Without them, a crafted input reads the whole database.",
      },
      {
        label: "Secret vault",
        tech: "stops secret leaks",
        consequence: "Without it, keys end up exposed in the code.",
      },
    ],
    hint: "Turn off a defense to see what gets through.",
    hintSafe: "This is how I ship: every defense in place, zero vectors open.",
    hintExposed: "Turn the defenses back on to seal every vector.",
    dialLabel: "Trust instrument: four defenses you can switch off and on.",
    caption: "The same defenses I ship to production.",
  },
  experience: {
    label: "Experience",
    heading: "My path so far.",
    items: [
      {
        period: "2026",
        role: "B.Sc. Software Engineering (graduated)",
        summary: "B.Sc. in Software Engineering, Universidad Cenfotec.",
      },
      {
        period: "2025 — Present",
        role: "Full Stack Engineer · Application Hardening (AppSec) — Babel",
        summary:
          "Application security on large-scale enterprise software. Remediated 1,000+ vulnerabilities (SAST/SCA) across ~50 applications and services, mostly Node.js, and built security gates into 15 CI/CD pipelines that block vulnerable builds before production. I lean on Kubernetes, Grafana, and OpenAPI for orchestration, observability, and API documentation.",
      },
      {
        period: "2024",
        role: "Freelance Full-Stack Engineer",
        summary:
          "End-to-end mobile MVP for an events client (discovery, invitations, and check-ins), with REST APIs, secure authentication, and maps. Design, iterate, and validate cycles directly with the client.",
      },
    ],
    awards: [
      "3rd place · ExpoCenfo 2025 — MediAmigo",
      "3rd place · ExpoCenfo 2023 — QuitSmoke",
    ],
  },
  contact: {
    label: "Contact",
    heading: "Let's work",
    headingAccent: "together.",
    body: "I'm available for freelance projects. Tell me what you have in mind.",
    ctaLabel: "Get in touch",
    availability: "Available for freelance",
    copy: "Copy",
    copied: "Copied!",
  },
  footer: {
    builtWith: "Built with Next.js, Tailwind & GSAP",
    rights: "All rights reserved.",
  },
  meta: {
    title: "Gabriel Porras — Software Engineer · Application Security",
    description:
      "Software engineer focused on application security (AppSec). I build and secure products end to end, with a focus on quality and performance.",
  },
  a11y: {
    skipToContent: "Skip to content",
    backToTop: "Back to top",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  notFound: {
    title: "Page not found",
    body: "The page you're looking for doesn't exist or was moved.",
    cta: "Back to home",
  },
  caseStudy: {
    back: "Work",
    challenge: "The challenge",
    howItWorks: "How it works",
    flowNote: "From a written sentence to a spoken reminder, end to end.",
    features: "What it does",
    gallery: "The build",
    details: "Details",
    role: "Role",
    year: "Year",
    recognition: "Recognition",
    stack: "Stack",
    repo: "View repository",
  },
};
