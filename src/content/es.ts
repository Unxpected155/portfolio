import type { Dictionary } from "./types";

export const es: Dictionary = {
  name: "Gabriel Porras Brenes",
  nav: {
    story: "Mi historia",
    services: "Servicios",
    help: "Así trabajamos",
    work: "Clientes",
    contact: "Hablemos",
    otherLang: "English",
    tech: "Perfil técnico",
  },
  hero: {
    headline: "Software hecho a la medida de tu negocio.",
    subhead:
      "Escucho cómo trabajas hoy, construyo la solución que necesitas y te acompaño cuando empiezas a usarla.",
    cta: "Hablemos",
    secondary: "Ver servicios",
    reassurance: "La consulta tiene un costo y se descuenta de tu proyecto si seguimos.",
    proof: "Clientes en Costa Rica, España y Estados Unidos",
    phoneLabel: "Pantalla de inicio de la app de finanzas personales: cuánto dinero hay hoy y cuánto queda libre en el mes",
  },
  about: {
    label: "Mi historia",
    heading: "Mi primer cliente fui yo.",
    before: [
      "Nunca llevé un control real de mis finanzas. Abrir el Excel me daba pereza, y cada app que probaba me obligaba a trabajar a su manera. Así que construí la mía, pensando también en el día que maneje las finanzas de un hogar.",
      "Se la enseñé a amigos y familia, y más de uno me dijo:",
    ],
    quote: "«Eso me serviría»",
    pause: {
      lead: "Software hecho para",
      from: "mí.",
      to: "ti.",
      close: "A tu manera.",
      sr: "Primero hice software para mí. Ahora lo hago para ti, a tu manera.",
    },
  },
  help: {
    label: "Así trabajamos",
    heading: "De la primera charla a tu negocio funcionando.",
    steps: [
      {
        title: "Escucho cómo trabajas.",
        body: "Me cuentas qué te quita tiempo: el Excel que solo tú entiendes, los pedidos que se pierden en WhatsApp.",
      },
      {
        title: "Construyo a tu medida.",
        body: "Te muestro avances seguido y lo ajustamos juntos.",
      },
      {
        title: "Te lo entrego y te acompaño.",
        body: "Te enseño a usarlo y sigo disponible. Si algo no funciona como esperabas, lo ajustamos.",
      },
    ],
  },
  services: {
    label: "Servicios",
    heading: "¿Qué necesitas resolver?",
    items: [
      {
        slug: "pagina-web",
        title: "Página web para tu negocio",
        pain: "«Nadie me encuentra en internet.»",
        body: "Un sitio con tu estilo, que Google encuentra y que lleva a tus clientes directo a tu WhatsApp.",
      },
      {
        slug: "sistema-a-la-medida",
        title: "Sistema a la medida",
        pain: "«Llevo todo en Excel, cuadernos o WhatsApp.»",
        body: "Inventario, pedidos, citas o clientes en un solo lugar, y lo usas desde el celular como una app.",
      },
      {
        slug: "automatizaciones-ia",
        title: "Automatizaciones con IA",
        pain: "«Pierdo horas en tareas que se repiten.»",
        body: "Respuestas y avisos automáticos, y tus herramientas conectadas para que trabajen solas.",
      },
    ],
    care: "Y después de entregarlo, lo sigo cuidando: dominio, correo, actualizaciones y seguridad.",
    more: "Ver el servicio",
    soonNote: "Estoy preparando esta página con todo el detalle. Mientras tanto, cuéntame qué necesitas y te digo cómo lo resolvería.",
    back: "Volver al inicio",
  },
  work: {
    label: "Clientes",
    heading: "En lo que he ayudado a mis clientes.",
    stories: [
      {
        key: "alli",
        name: "El portafolio de Alli",
        meta: "Diseñadora gráfica · Costa Rica",
        body: "Alli empezaba su emprendimiento de diseño y no tenía dónde mostrar su trabajo. Construimos allidisgraf.com con su estilo, y ella misma lo actualiza. Con esa base abrió sus redes, y su primer reel, que preparamos juntos, llegó a 1,278 vistas.",
        link: { href: "https://allidisgraf.com", label: "Ver allidisgraf.com", external: true },
        testimonial: {
          quote: "Gabriel escucha, se involucra y busca que el resultado realmente represente a cada cliente. Ver mi página terminada me motivó a tomar mi proyecto más en serio.",
          author: "Alli · Diseñadora gráfica",
        },
        alts: [
          "Página de inicio del portafolio de Alli en computadora: su nombre grande sobre manchas de acuarela",
          "El mismo portafolio en el celular, con los botones para ver proyectos y escribirle",
        ],
      },
      {
        key: "dkolor",
        name: "D'Kolor Painting",
        meta: "Pintura y remodelación · Jacksonville, Estados Unidos",
        body: "Una empresa familiar de pintura que dependía del boca a boca. Su sitio, en inglés y español, muestra el antes y el después de cada trabajo y lleva el presupuesto a WhatsApp con un toque. También lo preparé para que Google lo encuentre.",
        link: { href: "/es/work/dkolor", label: "Ver el caso" },
        alts: [
          "Página de inicio de D'Kolor en computadora, con los botones para llamar o escribir por WhatsApp",
          "Comparador de antes y después en el celular: una pared sin pintar y la misma pared terminada",
        ],
      },
    ],
    backing: [
      "También construí la primera versión de WyldSociety, una startup en Marbella, España, durante 10 meses.",
      "Hoy trabajo como ingeniero de software en una multinacional, y llevo esos mismos estándares a cada proyecto.",
    ],
  },
  contact: {
    heading: "Hablemos.",
    body: "Cuéntame qué te quita tiempo en tu trabajo. Lo vemos juntos y te digo cómo lo resolvería.",
    photoAlt: "Gabriel Porras, con lentes y camiseta oscura, sonriendo con las manos juntas",
    cta: "Hablemos",
    response: "Te respondo en menos de 24 horas.",
    emailPrompt: "¿Prefieres correo?",
    faq: [
      {
        q: "¿Qué pasa cuando te escribo?",
        a: "Agendamos una consulta para entender tu caso. Tiene un costo y se descuenta de tu proyecto si seguimos. Al día siguiente te mando por escrito el alcance, el precio cerrado y la fecha.",
      },
      {
        q: "¿Cuánto cuesta y cuánto tarda?",
        a: "Depende de lo que necesites. Después de conversar te doy un precio cerrado y una fecha de entrega, antes de empezar.",
      },
    ],
  },
  engineering: {
    metaTitle: "Gabriel Porras · Ingeniería y seguridad de aplicaciones",
    metaDescription:
      "Perfil técnico de Gabriel Porras: seguridad de aplicaciones, desarrollo full-stack, proyectos premiados y notas de ingeniería.",
    label: "Para equipos técnicos",
    heading: "Ingeniero de software enfocado en seguridad de aplicaciones.",
    summary:
      "Corrijo vulnerabilidades en aplicaciones empresariales apoyándome en análisis de seguridad e IA, y ayudo a que los pipelines de CI/CD bloqueen lo inseguro antes de producción. Vengo del desarrollo full-stack en Node.js, TypeScript y Java, así que entiendo el código que reviso y explico cada hallazgo en términos que un equipo puede aplicar.",
    cv: "Descargar CV",
    cvNote: "PDF · 1 página",
    facts: [
      "Más de 1,000 vulnerabilidades corregidas",
      "Dos premios en ExpoCenfo",
      "Inglés profesional",
    ],
    codeLab: {
      label: "Lab",
      heading: "Vulnerable y corregido, en código.",
      intro:
        "Cuatro problemas que el análisis de seguridad encuentra seguido. Cambia entre la versión vulnerable y la corregida.",
      note: "Ejemplos escritos para esta página, no código de clientes.",
      casesLabel: "Casos",
      vulnerable: "Vulnerable",
      fixed: "Corregido",
      risk: "El riesgo",
      fixLabel: "La corrección",
      detect: "Cómo lo detecto",
      cases: [
        {
          key: "sql",
          title: "Inyección SQL",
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
          risk: "El valor del usuario se pega dentro del SQL. Con «' OR '1'='1» cualquiera lee los pedidos de todos los clientes.",
          fix: "La consulta va parametrizada: el valor viaja aparte y la base de datos nunca lo ejecuta como SQL.",
          detect: "Análisis estático (SAST) con reglas de inyección.",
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
          risk: "El comentario se inserta como HTML. Uno con un <script> se ejecuta en el navegador de cada persona que lo lee.",
          fix: "textContent trata el contenido como texto, nunca como HTML.",
          detect: "Análisis estático (SAST) y revisión de código.",
        },
        {
          key: "secrets",
          title: "Secretos en el código",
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
          risk: "La clave queda en el repositorio y en cada copia del código. Quien la vea puede cobrar o reembolsar a tu nombre.",
          fix: "La clave vive en el entorno o en una bóveda de secretos, y la app no arranca si falta.",
          detect: "Escaneo de secretos en el repositorio.",
        },
        {
          key: "ratelimit",
          title: "Fuerza bruta en el login",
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
          risk: "Nada frena los intentos: un bot puede probar miles de contraseñas por minuto.",
          fix: "Cinco intentos cada 15 minutos por IP. Los siguientes reciben HTTP 429.",
          detect: "Revisión de la API y prueba de carga que confirma el 429.",
        },
      ],
    },
    projectsLabel: "Proyectos",
    projectsHeading: "Construidos de punta a punta.",
    projects: [
      {
        name: "MediAmigo",
        meta: "2025 · Equipo RocketDuo",
        award: "3.er lugar · ExpoCenfo 2025",
        body: "Un familiar escribe en lenguaje natural y la IA lo convierte en un recordatorio que un dispositivo ESP32 reproduce en voz a la hora indicada, con botón de emergencia por SMS. Me encargué de las integraciones y la lógica de recordatorios, con las claves de API fuera del código.",
        tags: "Python · Flask · OpenAI · Azure · Twilio · ESP32",
        link: { href: "/es/work/mediamigo", label: "Ver el caso" },
      },
      {
        name: "QuitSmoke",
        meta: "2023 · Proyecto en equipo",
        award: "3.er lugar · ExpoCenfo 2023",
        body: "Plataforma para dejar de fumar conectada a un wearable con Arduino. Construí la autenticación y autorización con Spring Security y JWT, controles de privacidad para datos de salud y el procesamiento de las lecturas de los sensores.",
        tags: "Spring Boot · Angular · Spring Security · JWT · AWS EC2 · Arduino",
        link: { href: "/es/work/quitsmoke", label: "Ver el caso" },
      },
      {
        name: "FinanzApp",
        meta: "2026 · Proyecto personal",
        body: "La app de finanzas que construí para mí, pensada también como laboratorio de seguridad de aplicaciones. El repositorio usa GitHub Advanced Security y el código crítico de seguridad lo escribí a mano, sin delegarlo a la IA.",
        tags: "Java · Spring Boot · React · PostgreSQL · PWA · CodeQL",
        link: { href: "/es/work/finanzas", label: "Ver el caso" },
      },
    ],
    notesLabel: "Notas de ingeniería",
    noteCase: { list: "Casos", label: "Caso", open: "Abierto", resolved: "Resuelto" },
    notesHeading: "Cómo resuelvo problemas.",
    notesIntro:
      "La IA es una de mis herramientas, como Snyk o GitHub Advanced Security, no la que hace el trabajo por mí: identifico el problema, decido qué hacer, reviso cada cambio y compruebo que funcione. Con ella implemento más rápido. Estos son casos reales.",
    noteTerms: { problem: "Problema", solution: "Cómo lo resolví", check: "Cómo lo comprobé" },
    notes: [
      {
        title: "Capturas reales sin datos reales",
        problem:
          "Quería mostrar mi app de finanzas en este sitio sin exponer mis datos personales.",
        solution:
          "Con IA como herramienta, levanté una base PostgreSQL aparte en Docker con datos ficticios y entré con una passkey virtual de Playwright (WebAuthn) que solo existió durante la sesión.",
        check:
          "Mi base de desarrollo nunca se tocó. Las capturas salieron en claro y oscuro, a tamaño de iPhone.",
      },
      {
        title: "Correo con dominio propio por $0",
        problem: "Necesitaba un correo profesional sin pagar un buzón aparte.",
        solution:
          "Siguiendo una guía paso a paso con IA, configuré Cloudflare Email Routing hacia Gmail, un registro SPF que autoriza a Cloudflare y a Google, y el envío desde Gmail con el dominio por SMTP con TLS.",
        check:
          "Consulté el SPF publicado con una consulta DNS y probé envío y recepción: llega a la bandeja de entrada. DMARC queda en p=none, porque el envío no firma DKIM con el dominio.",
      },
      {
        title: "Auditar un sistema que otra persona construyó con IA",
        problem:
          "Alguien construyó con IA un sistema de planillas para varias empresas y me pidió revisarlo. En la auditoría apareció algo grave: el administrador de una empresa podía crear un usuario con el correo de alguien de otra y entrar como esa persona. Además, el login aceptaba intentos sin límite.",
        solution:
          "Encontré los hallazgos con Snyk, GitHub Advanced Security y una IA con skills de seguridad, y decidí qué cerrar primero. Usando la IA como herramienta, até la sesión a la empresa correcta, separé los permisos por rol, limité el login a 5 intentos cada 15 minutos (HTTP 429), actualicé una librería con dos CVE y dejé el contenedor Docker sin correr como root.",
        check:
          "Repetí el mismo ataque contra el ambiente de pruebas y quedó bloqueado. Se sumaron 38 pruebas de seguridad: hoy pasan 524 pruebas con 96.7 % de cobertura.",
      },
      {
        title: "Un sitio que respeta tu tamaño de letra",
        problem:
          "Mi público incluye personas mayores que agrandan la letra del celular, y muchos sitios se rompen cuando lo hacen.",
        solution:
          "Definí las reglas de accesibilidad y las apliqué con IA: tamaños en rem, una fuente variable en un solo archivo y animaciones que se apagan con la preferencia de reducir movimiento.",
        check:
          "Pruebas con Playwright en celular y computadora: sin desbordes, sin errores en consola y con contraste AA.",
      },
    ],
    experienceLabel: "Experiencia",
    experienceHeading: "Mi recorrido.",
    awardLabel: "Premio",
    milestones: [
      { year: "2026", title: "Bachillerato en Ingeniería de Software", org: "Universidad Cenfotec" },
      {
        year: "2025",
        title: "Ingeniero Full Stack · Seguridad de aplicaciones",
        org: "Empresa de software · Cliente multinacional · Hasta hoy",
        detail: "Más de 1,000 vulnerabilidades corregidas (SAST, SCA y contenedores), apoyado en IA.",
      },
      { year: "2025", title: "3.er lugar en ExpoCenfo con MediAmigo", org: "Universidad Cenfotec", award: true },
      {
        year: "2024",
        title: "Ingeniero Full-Stack Freelance",
        org: "Wyld Society · Marbella, España (remoto)",
        detail: "Un MVP para iOS entregado de punta a punta y validado con el cliente en inglés.",
      },
      { year: "2023", title: "3.er lugar en ExpoCenfo con QuitSmoke", org: "Universidad Cenfotec", award: true },
      { year: "2021", title: "Curso intensivo de inglés", org: "INTENSA", detail: "Hoy trabajo en inglés." },
    ],
    jobs: [
      {
        period: "Sep 2025 · Presente",
        role: "Ingeniero Full Stack · Hardening de aplicaciones (AppSec)",
        org: "Empresa de software · Asignado a un cliente multinacional",
        summary:
          "Corregí más de 1,000 vulnerabilidades detectadas por análisis SAST, SCA y de contenedores en decenas de aplicaciones y servicios, principalmente en Node.js. Contribuí a security gates en CI/CD que bloquean builds con hallazgos críticos, apliqué TLS 1.2+, políticas de autenticación y límites de peticiones en APIs, y escribí guías de hardening que el equipo usa como referencia.",
      },
      {
        period: "Mar 2024 · Dic 2024",
        role: "Ingeniero Full-Stack Freelance",
        org: "Wyld Society · Marbella, España (remoto)",
        summary:
          "Entregué de punta a punta un MVP para iOS de una empresa de eventos: descubrimiento, invitaciones y check-ins, con FlutterFlow, Firebase, APIs REST, autenticación segura y Google Maps. Diseñé, iteré y validé directamente con el cliente, en inglés.",
      },
    ],
    education: {
      label: "Educación",
      items: [
        "Bachillerato en Ingeniería de Software · Universidad Cenfotec · 2026",
        "Curso intensivo de inglés · INTENSA · 2021",
      ],
    },
    languages: {
      label: "Idiomas",
      value: "Español · Inglés",
    },
    toolsLabel: "Herramientas",
    toolsHeading: "Con lo que trabajo.",
    toolsIntro: "Por dónde pasa un cambio, de la primera línea de código hasta producción. La seguridad va en medio, no al final.",
    tools: [
      {
        verb: "Escribo",
        caption: "La lógica y las pantallas.",
        items: ["TypeScript", "JavaScript", "Node.js", "Java", "Spring Boot", "React", "Next.js", "SQL"],
      },
      {
        verb: "Guardo",
        caption: "Los datos del negocio.",
        items: ["PostgreSQL", "SQL Server", "MySQL", "Oracle", "MongoDB", "Firebase"],
      },
      {
        verb: "Conecto",
        caption: "Cómo se hablan los sistemas.",
        items: ["REST", "GraphQL", "OpenAPI 3.x", "Políticas de autenticación", "Límites de peticiones"],
      },
      {
        verb: "Reviso seguridad",
        caption: "Antes de que llegue a producción.",
        items: ["Snyk (SAST, SCA, contenedores)", "SonarQube", "GitHub Advanced Security", "Spring Security", "JWT", "TLS"],
        gate: "Pasa la revisión",
      },
      {
        verb: "Entrego",
        caption: "Empaquetado y desplegado.",
        items: ["Security gates en CI/CD", "Git y GitHub", "Docker", "Kubernetes"],
      },
    ],
    contactHeading: "Hablemos de ingeniería.",
    contactBody:
      "Para posiciones, colaboraciones o revisar un problema de seguridad juntos. Te respondo en menos de 24 horas.",
    contactEmail: "Escríbeme",
  },
  footer: {
    techPrompt: "¿Eres de un equipo técnico?",
    techLink: "Ver mi perfil técnico",
    techBody: "Seguridad de aplicaciones, desarrollo full-stack, código vulnerable y corregido, y mi CV de una página.",

    builtWith: "Hecho con Next.js, Tailwind y GSAP",
    rights: "Todos los derechos reservados.",
  },
  meta: {
    title: "Gabriel Porras · Páginas web y software en Costa Rica",
    description:
      "Páginas web que Google encuentra, sistemas a la medida y automatizaciones con IA para negocios en Costa Rica. Precio cerrado antes de empezar.",
  },
  a11y: {
    skipToContent: "Saltar al contenido",
    backToTop: "Volver arriba",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },
  notFound: {
    title: "Esta página no está en su lugar.",
    body: "Puede que el enlace esté mal escrito o que la página ya no exista. Desde aquí te llevo a lo que sí está.",
    cta: "Volver al inicio",
    elsewhere: "O ve directo a",
    talk: "¿Buscabas algo en específico? Escríbeme",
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
    project: "Proyecto",
    backEngineering: "Perfil técnico",
    techDetails: "Detalles técnicos",
    myRole: "Mi papel",
    learned: "Lo que aprendí",
    ctaHeading: "¿Tu negocio necesita algo así?",
    ctaBody: "Cuéntame qué te quita tiempo o qué te gustaría que tus clientes pudieran hacer. Lo vemos juntos.",
    ctaButton: "Hablemos",
    techClose: "¿Quieres saber más de este proyecto o de cómo trabajo?",
    writeMe: "Escríbeme",
  },
};
