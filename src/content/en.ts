import type { Dictionary } from "./types";

export const en: Dictionary = {
  name: "Gabriel Porras Brenes",
  nav: {
    story: "My story",
    help: "How I help",
    work: "Projects",
    contact: "Let's talk",
    otherLang: "Español",
    tech: "Technical profile",
  },
  hero: {
    headline: "Software built around your business.",
    subhead:
      "I listen to how you work today, build the solution you need, and stay with you as you start using it.",
    cta: "Let's talk on WhatsApp",
    secondary: "See what I've built",
    reassurance: "The first conversation is free.",
    proof: "Clients in Costa Rica, Spain and the United States",
    phoneLabel: "Home screen of the personal finance app: how much money there is today and how much is left this month",
  },
  about: {
    label: "My story",
    heading: "My first client was me.",
    before: [
      "I never really kept track of my money. Opening the spreadsheet felt like a chore, and every app I tried made me work its way. So I built my own, also thinking ahead to the day I run a household's finances.",
      "I showed it to friends and family, and more than one of them told me:",
    ],
    quote: "“I could use that”",
    pause: {
      lead: "Software built for",
      from: "me.",
      to: "you.",
      close: "Your way.",
      sr: "First I built software for myself. Now I build it for you, your way.",
    },
  },
  help: {
    label: "How I help",
    heading: "How we work together.",
    steps: [
      {
        title: "I listen to how you work.",
        body: "You tell me about your day and what eats up your time: the spreadsheet only you understand, the orders that get lost in WhatsApp, the things you still do by hand.",
      },
      {
        title: "I build it around you.",
        body: "I show you progress often, so you can see it take shape and we adjust it together.",
      },
      {
        title: "I hand it over and stay with you.",
        body: "I teach you how to use it and stay available once you start using it for real. If something doesn't work the way you expected, we adjust it.",
      },
    ],
  },
  work: {
    label: "Projects",
    heading: "What I've built.",
    stories: [
      {
        key: "alli",
        name: "Alli's portfolio",
        meta: "Graphic designer · Costa Rica",
        body: "Alli wanted to start her graphic design business and had nowhere to show her work, not even social media. We built her portfolio, allidisgraf.com, in her own style, and she updates it herself from a simple panel. With that in place she opened her social accounts, and today she shares her work so more clients can find her.",
        link: { href: "https://allidisgraf.com", label: "Visit allidisgraf.com", external: true },
        alts: [
          "Home page of Alli's portfolio on a computer: her name in large type over watercolor stains",
          "The same portfolio on a phone, with buttons to see her projects and message her",
        ],
      },
      {
        key: "dkolor",
        name: "D'Kolor Painting",
        meta: "Painting and remodeling · Jacksonville, United States",
        body: "A family painting and remodeling business that relied on word of mouth and had nowhere to show its work. I built them a site in English and Spanish where customers slide to see the before and after of each job and request an estimate on WhatsApp with one tap. I also set it up so Google can find it.",
        link: { href: "/en/work/dkolor", label: "See the case" },
        alts: [
          "D'Kolor's home page on a computer, with buttons to call or message on WhatsApp",
          "Before and after slider on a phone: an unpainted wall and the same wall finished",
        ],
      },
      {
        key: "finanzas",
        name: "My finance app",
        meta: "The one that started it all",
        body: "I built it for myself: I log what I spend, see how much I have left this month and compare it with previous months. It works on the phone like an app and is designed to run a household's finances too.",
        link: { href: "/en/work/finanzas", label: "See the case" },
        alts: [
          "Transactions screen of the finance app, with the month's expenses grouped by day",
          "Monthly budget screen, with the planned amount for each category",
        ],
      },
    ],
    backing: [
      "I also built the first version of WyldSociety, a startup in Marbella, Spain, over 10 months.",
      "Today I work as a software engineer at a multinational company, and I bring those same standards to every project.",
    ],
  },
  contact: {
    heading: "Let's talk.",
    body: "Tell me what eats up your time at work. We'll look at it together and I'll tell you how I'd solve it.",
    cta: "Let's talk on WhatsApp",
    response: "I reply within 24 hours.",
    emailPrompt: "Prefer email?",
    faq: [
      {
        q: "What happens when I message you?",
        a: "We set up a first conversation, free and with no commitment, to understand your case.",
      },
      {
        q: "How much does it cost and how long does it take?",
        a: "It depends on what you need. After we talk, I give you a fixed price and a delivery date, before we start.",
      },
    ],
  },
  engineering: {
    metaTitle: "Gabriel Porras · Engineering and application security",
    metaDescription:
      "Gabriel Porras's technical profile: application security, full-stack development, award-winning projects and engineering notes.",
    label: "For technical teams",
    heading: "Software engineer focused on application security.",
    summary:
      "I fix vulnerabilities in enterprise applications using security scanning and AI, and help CI/CD pipelines stop insecure builds before production. My background is full-stack in Node.js, TypeScript and Java, so I understand the code I review and explain every finding in terms a team can act on.",
    cv: "Download CV",
    cvNote: "PDF · 1 page",
    facts: ["1,000+ vulnerabilities fixed", "Two ExpoCenfo awards", "Professional English (B2+)"],
    codeLab: {
      label: "Lab",
      heading: "Vulnerable and fixed, in code.",
      intro: "Four problems security scans find often. Switch between the vulnerable and the fixed version.",
      note: "Examples written for this page, not client code.",
      casesLabel: "Cases",
      vulnerable: "Vulnerable",
      fixed: "Fixed",
      risk: "The risk",
      fixLabel: "The fix",
      detect: "How I catch it",
      cases: [
        {
          key: "sql",
          title: "SQL injection",
          file: "orders.route.js",
          vulnerable: [
            'app.get("/orders", async (req, res) => {',
            '  const sql = `SELECT * FROM orders WHERE customer = \'${req.query.customer}\'`;',
            "  const rows = await db.query(sql);",
            "  res.json(rows);",
            "});",
          ],
          vulnerableMark: [1, 2],
          fixed: [
            'app.get("/orders", async (req, res) => {',
            '  const sql = "SELECT * FROM orders WHERE customer = $1";',
            "  const rows = await db.query(sql, [req.query.customer]);",
            "  res.json(rows);",
            "});",
          ],
          fixedMark: [1, 2],
          risk: "The user's value is pasted into the SQL. With “' OR '1'='1” anyone can read every customer's orders.",
          fix: "The query is parameterized: the value travels separately and the database never runs it as SQL.",
          detect: "Static analysis (SAST) with injection rules.",
        },
        {
          key: "xss",
          title: "XSS",
          file: "comments.js",
          vulnerable: [
            "function renderComment(comment) {",
            '  const el = document.createElement("p");',
            "  el.innerHTML = comment.text;",
            "  list.append(el);",
            "}",
          ],
          vulnerableMark: [2],
          fixed: [
            "function renderComment(comment) {",
            '  const el = document.createElement("p");',
            "  el.textContent = comment.text;",
            "  list.append(el);",
            "}",
          ],
          fixedMark: [2],
          risk: "The comment is inserted as HTML. One with a <script> runs in the browser of everyone who reads it.",
          fix: "textContent treats the content as text, never as HTML.",
          detect: "Static analysis (SAST) and code review.",
        },
        {
          key: "secrets",
          title: "Secrets in code",
          file: "payments.js",
          vulnerable: [
            'import Stripe from "stripe";',
            "",
            'const stripe = new Stripe("sk_live_xxxxxxxxxxxxxxxx");',
          ],
          vulnerableMark: [2],
          fixed: [
            'import Stripe from "stripe";',
            "",
            "const key = process.env.STRIPE_SECRET_KEY;",
            'if (!key) throw new Error("STRIPE_SECRET_KEY is not set");',
            "const stripe = new Stripe(key);",
          ],
          fixedMark: [2, 3, 4],
          risk: "The key sits in the repository and in every copy of the code. Anyone who sees it can charge or refund in your name.",
          fix: "The key lives in the environment or a secrets vault, and the app won't start without it.",
          detect: "Secret scanning on the repository.",
        },
        {
          key: "ratelimit",
          title: "Brute force on login",
          file: "auth.route.js",
          vulnerable: [
            'import { login } from "./auth.js";',
            "",
            'app.post("/login", login);',
          ],
          vulnerableMark: [2],
          fixed: [
            'import { login } from "./auth.js";',
            'import rateLimit from "express-rate-limit";',
            "",
            "const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5 });",
            'app.post("/login", loginLimiter, login);',
          ],
          fixedMark: [1, 3, 4],
          risk: "Nothing slows the attempts down: a bot can try thousands of passwords a minute.",
          fix: "Five attempts every 15 minutes per IP. The rest get HTTP 429.",
          detect: "API review and a load test that confirms the 429.",
        },
      ],
    },
    projectsLabel: "Projects",
    projectsHeading: "Built end to end.",
    projects: [
      {
        name: "MediAmigo",
        meta: "2025 · RocketDuo team",
        award: "3rd place · ExpoCenfo 2025",
        body: "A family member writes in plain language and the AI turns it into a reminder that an ESP32 device reads aloud at the right time, with an SMS emergency button. I owned the integrations and the reminder logic, with API keys kept out of the code.",
        tags: "Python · Flask · OpenAI · Azure · Twilio · ESP32",
        link: { href: "/en/work/mediamigo", label: "See the case" },
      },
      {
        name: "QuitSmoke",
        meta: "2023 · Team project",
        award: "3rd place · ExpoCenfo 2023",
        body: "A quit-smoking platform connected to an Arduino wearable. I built authentication and authorization with Spring Security and JWT, privacy controls for health data and the processing of the sensor readings.",
        tags: "Spring Boot · Angular · Spring Security · JWT · AWS EC2 · Arduino",
        link: { href: "/en/work/quitsmoke", label: "See the case" },
      },
      {
        name: "FinanzApp",
        meta: "2026 · Personal project",
        body: "The finance app I built for myself, also designed as an application security lab. The repository runs GitHub Advanced Security, and I wrote the security-critical code by hand instead of handing it to AI.",
        tags: "Java · Spring Boot · React · PostgreSQL · PWA · CodeQL",
        link: { href: "/en/work/finanzas", label: "See the case" },
      },
    ],
    notesLabel: "Engineering notes",
    noteMore: { open: "See how I solved it", close: "Hide" },
    notesHeading: "How I solve problems.",
    notesIntro:
      "AI is one of my tools, like Snyk or GitHub Advanced Security, not something that does the work for me: I identify the problem, decide what to do, review every change and verify that it works. With it I implement faster. These are real cases.",
    noteTerms: { problem: "Problem", solution: "How I solved it", check: "How I checked it" },
    notes: [
      {
        title: "Real screenshots without real data",
        problem: "I wanted to show my finance app on this site without exposing my personal data.",
        solution:
          "Using AI as a tool, I spun up a separate PostgreSQL database in Docker with fictional data and signed in with a Playwright virtual passkey (WebAuthn) that only existed during the session.",
        check: "My development database was never touched. The screenshots came out in light and dark, at iPhone size.",
      },
      {
        title: "Custom-domain email for $0",
        problem: "I needed a professional email address without paying for another mailbox.",
        solution:
          "Following a step-by-step guide with AI, I set up Cloudflare Email Routing to Gmail, an SPF record that authorizes Cloudflare and Google, and sending from Gmail as the domain over SMTP with TLS.",
        check:
          "I checked the published SPF with a DNS query and tested sending and receiving: it lands in the inbox. DMARC stays at p=none because outgoing mail isn't DKIM-signed with the domain.",
      },
      {
        title: "Auditing a system someone else built with AI",
        problem:
          "Someone built a multi-company payroll system with AI and asked me to review it. The audit surfaced something serious: an admin from one company could create a user with the email of someone from another company and sign in as that person. The login also allowed unlimited attempts.",
        solution:
          "I found the issues with Snyk, GitHub Advanced Security and an AI with security skills, and decided what to close first. Using AI as a tool, I bound the session to the right company, split permissions by role, limited login to 5 attempts every 15 minutes (HTTP 429), upgraded a library with two CVEs and stopped the Docker container from running as root.",
        check:
          "I replayed the same attack against the test environment and it was blocked. 38 security tests were added: 524 tests now pass with 96.7% coverage.",
      },
      {
        title: "A site that respects your text size",
        problem: "My audience includes older people who enlarge their phone's text, and many sites break when they do.",
        solution:
          "I set the accessibility rules and applied them with AI: sizes in rem, one variable font file and animations that turn off with the reduced-motion preference.",
        check: "Playwright tests on phone and desktop, light and dark: no overflow, no console errors and AA contrast.",
      },
    ],
    experienceLabel: "Experience",
    experienceHeading: "My path.",
    awardLabel: "Award",
    milestones: [
      { year: "2026", title: "Bachelor's in Software Engineering", org: "Universidad Cenfotec" },
      {
        year: "2025",
        title: "Full Stack Engineer · Application security",
        org: "Software company · Multinational client · To date",
        detail: "1,000+ vulnerabilities fixed (SAST, SCA and containers), with AI assistance.",
      },
      { year: "2025", title: "3rd place at ExpoCenfo with MediAmigo", org: "Universidad Cenfotec", award: true },
      {
        year: "2024",
        title: "Freelance Full-Stack Engineer",
        org: "Wyld Society · Marbella, Spain (remote)",
        detail: "An iOS MVP delivered end to end and validated with the client in English.",
      },
      { year: "2023", title: "3rd place at ExpoCenfo with QuitSmoke", org: "Universidad Cenfotec", award: true },
      { year: "2021", title: "Intensive English course", org: "INTENSA", detail: "I now work in English (B2+)." },
    ],
    jobs: [
      {
        period: "Sep 2025 · Present",
        role: "Full Stack Engineer · Application Hardening (AppSec)",
        org: "Software company · Assigned to a multinational client",
        summary:
          "Fixed 1,000+ vulnerabilities flagged by SAST, SCA and container scanning across dozens of applications and services, mostly Node.js. Contributed to CI/CD security gates that block builds with critical findings, applied TLS 1.2+, authentication policies and rate limiting to APIs, and wrote hardening guides the team uses as references.",
      },
      {
        period: "Mar 2024 · Dec 2024",
        role: "Freelance Full-Stack Software Engineer",
        org: "Wyld Society · Marbella, Spain (remote)",
        summary:
          "Delivered an iOS MVP end to end for an events company: discovery, invitations and check-ins, with FlutterFlow, Firebase, REST APIs, secure authentication and Google Maps. Designed, iterated and validated directly with the client, in English.",
      },
    ],
    education: {
      label: "Education",
      items: [
        "B.S. in Software Engineering · Universidad Cenfotec · 2026",
        "Intensive English Course · INTENSA · 2021",
      ],
    },
    languages: { label: "Languages", value: "Spanish (native) · English (B2+, professional) · Portuguese (A2)" },
    toolsLabel: "Tools",
    toolsHeading: "What I work with.",
    tools: [
      {
        title: "Application security",
        items: "Snyk (SAST, SCA, containers) · Apiiro · SonarQube · GitHub Advanced Security · Spring Security · JWT · TLS",
        accent: true,
      },
      { title: "DevOps", items: "CI/CD security gates · Docker · Kubernetes · Git and GitHub · Grafana" },
      { title: "APIs", items: "REST · GraphQL · OpenAPI 3.x · Authentication policies · Rate limiting" },
      { title: "Languages and frameworks", items: "TypeScript · JavaScript · Node.js · Java · Spring Boot · React · Next.js · SQL" },
      { title: "Databases", items: "PostgreSQL · SQL Server · MySQL · Oracle · MongoDB · Firebase" },
    ],
    contactHeading: "Let's talk engineering.",
    contactBody: "For roles, collaborations or working through a security problem together. I reply within 24 hours.",
    contactEmail: "Email me",
  },
  footer: {
    techPrompt: "On a technical team?",
    techLink: "See my technical profile",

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
    project: "Project",
    backEngineering: "Technical profile",
    techDetails: "Technical details",
    myRole: "My part",
    learned: "What I learned",
    ctaHeading: "Does your business need something like this?",
    ctaBody: "Tell me what takes up your time or what you'd like your clients to be able to do. We'll look at it together.",
    ctaButton: "Let's talk on WhatsApp",
    techClose: "Want to know more about this project or how I work?",
    writeMe: "Email me",
  },
};
