import type { Lang } from "./types";

export type ProjectI18n = {
  tagline: string;
  description: string;
  role: string;
  award?: string;
};

export type CaseStudyFeature = { title: string; body: string };

export type CaseStudyImage = {
  src: string;
  alt: Record<Lang, string>;
  /** CSS object-position for the tile (defaults to center). */
  position?: string;
};

export type CaseStudyI18n = {
  summary: string;
  challenge: string[];
  features: CaseStudyFeature[];
  /** Owner voice: before, what we built, what their clients can do now. */
  story?: CaseStudyFeature[];
  /** Tech voice: my real part in the team, and what I learned. */
  myRole?: string;
  learned?: string;
};

export type CaseStudy = {
  /**
   * Who reads the page. "owner": business owners arriving from the home page
   * (plain words, the finished site first, WhatsApp to close). "tech":
   * recruiters and engineers arriving from /ingenieria.
   */
  voice: "owner" | "tech";
  /** Owner voice: the finished site, a desktop view plus a phone view. */
  showcase?: { browser?: string; phones: string[]; alt: Record<Lang, [string, string]> };
  /** Keys a project-specific diagram component in the case-study view. */
  flow?: "mediamigo";
  images: CaseStudyImage[];
  /** Overrides the shared gallery heading (default: dict.caseStudy.gallery). */
  galleryLabel?: Record<Lang, string>;
  i18n: Record<Lang, CaseStudyI18n>;
};

export type Project = {
  slug: string;
  name: string;
  year: string;
  featured: boolean;
  tags: string[];
  image?: string;
  /** CSS object-position for the cover image (defaults to center). */
  imagePosition?: string;
  links: {
    live?: string;
    repo?: string;
    repoBackend?: string;
  };
  i18n: Record<Lang, ProjectI18n>;
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "dkolor",
    name: "D'Kolor",
    year: "2026",
    featured: true,
    tags: ["React", "Vite", "Tailwind", "Framer Motion"],
    image: "/images/projects/dkolor/cover.jpg",
    links: {
      // El sitio en vivo está caído; se reactivará el enlace cuando vuelva a estar en línea.
      // live: "https://www.dkolorpainting.com",
    },
    i18n: {
      es: {
        tagline:
          "Landing de alta conversión para una empresa de pintura y remodelación",
        description:
          "Sitio de una página para captar clientes: comparador interactivo antes/después, servicios con fotos, formulario validado y contacto directo por WhatsApp. Bilingüe y pensado primero para móvil.",
        role: "Freelance · Diseño y desarrollo frontend",
      },
      en: {
        tagline:
          "A high-conversion landing page for a painting & remodeling company",
        description:
          "A one-page site built to win clients: an interactive before/after slider, photo-rich services, a validated contact form, and direct WhatsApp contact. Bilingual and mobile-first.",
        role: "Freelance · Design & frontend development",
      },
    },
    caseStudy: {
      voice: "owner",
      showcase: {
        browser: "/proyectos/dkolor/inicio-computadora.webp",
        phones: ["/proyectos/dkolor/antes-despues-celular.webp"],
        alt: {
          es: [
            "Página de inicio del sitio de D'Kolor en computadora",
            "Deslizador de antes y después del sitio de D'Kolor en celular",
          ],
          en: [
            "D'Kolor's home page on a computer",
            "D'Kolor's before and after slider on a phone",
          ],
        },
      },
      galleryLabel: { es: "El trabajo de D'Kolor", en: "D'Kolor's work" },
      images: [
        {
          src: "/images/projects/dkolor/exterior-after.webp",
          alt: {
            es: "Fachada de una casa tras el trabajo de pintura exterior",
            en: "A house exterior after the repainting work",
          },
        },
        {
          src: "/images/projects/dkolor/interior-after.webp",
          alt: {
            es: "Interior terminado tras la pintura y remodelación",
            en: "A finished interior after painting and remodeling",
          },
        },
        {
          src: "/images/projects/dkolor/bathroom-after.webp",
          alt: {
            es: "Baño renovado tras el trabajo de remodelación",
            en: "A renovated bathroom after the remodeling work",
          },
        },
      ],
      i18n: {
        es: {
          summary:
            "Una empresa familiar de pintura y remodelación en Jacksonville, Estados Unidos. Les construí un sitio en inglés y español para que sus clientes vean su trabajo y pidan un presupuesto con un toque.",
          challenge: [],
          story: [
            {
              title: "Cómo estaban",
              body: "Dependían del boca a boca. Un cliente nuevo no tenía dónde ver sus trabajos terminados ni una forma rápida de pedir un presupuesto.",
            },
            {
              title: "Lo que construimos",
              body: "Un sitio de una sola página, en inglés y español y pensado primero para el celular. Muestra sus servicios con fotos reales y un deslizador para comparar el antes y el después de cada trabajo. También lo preparé para que Google lo encuentre.",
            },
            {
              title: "Lo que sus clientes pueden hacer ahora",
              body: "Ver la calidad del trabajo con solo deslizar el dedo y pedir su presupuesto por WhatsApp o con un formulario corto, que avisa si un dato está mal escrito para no perder ningún contacto.",
            },
          ],
          features: [
            {
              title: "Comparador de antes y después",
              body: "Un control deslizante que se arrastra para revelar la transformación en fachadas, interiores y baños.",
            },
            {
              title: "Catálogo de servicios",
              body: "Ocho servicios (pintura exterior e interior, gabinetes, lavado a presión, cercas de madera, techos, pisos PVC, puertas y ventanas) con foto e ícono.",
            },
            {
              title: "Formulario validado",
              body: "Validación en tiempo real de nombre, teléfono y correo con Zod, para no perder contactos por datos mal escritos.",
            },
            {
              title: "Contacto directo por WhatsApp",
              body: "Botón flotante y enlaces con mensaje escrito de antemano, además de teléfono en español e inglés.",
            },
            {
              title: "SEO básico",
              body: "Títulos, descripciones y estructura preparados para que Google entienda y muestre el sitio.",
            },
            {
              title: "Bilingüe y para celular",
              body: "React, Vite y Tailwind, con animaciones medidas (Framer Motion) que guían la atención sin estorbar.",
            },
          ],
        },
        en: {
          summary:
            "A family painting and remodeling company in Jacksonville, United States. I built them a site in English and Spanish so their clients can see their work and request an estimate in one tap.",
          challenge: [],
          story: [
            {
              title: "Where they started",
              body: "They relied on word of mouth. A new client had nowhere to see their finished work and no quick way to ask for an estimate.",
            },
            {
              title: "What we built",
              body: "A one-page site in English and Spanish, designed for phones first. It shows their services with real photos and a slider to compare the before and after of each job. I also prepared it so Google can find it.",
            },
            {
              title: "What their clients can do now",
              body: "See the quality of the work with a swipe and request an estimate by WhatsApp or through a short form that flags a mistyped detail, so no lead is lost.",
            },
          ],
          features: [
            {
              title: "Before and after slider",
              body: "A draggable control that reveals the transformation on exteriors, interiors and bathrooms.",
            },
            {
              title: "Service catalog",
              body: "Eight services (exterior and interior painting, cabinets, pressure washing, wood fences, roofs, PVC flooring, doors and windows) with photo and icon.",
            },
            {
              title: "Validated form",
              body: "Real-time validation of name, phone and email with Zod, so leads aren't lost to mistyped details.",
            },
            {
              title: "Direct WhatsApp contact",
              body: "A floating button and links with a prewritten message, plus phone lines in Spanish and English.",
            },
            {
              title: "Basic SEO",
              body: "Titles, descriptions and structure prepared so Google understands and shows the site.",
            },
            {
              title: "Bilingual and phone-first",
              body: "React, Vite and Tailwind, with measured animations (Framer Motion) that guide attention without getting in the way.",
            },
          ],
        },
      },
    },
  },
  {
    slug: "mediamigo",
    name: "MediAmigo",
    year: "2025",
    featured: true,
    tags: ["Python", "Flask", "OpenAI", "Azure", "Twilio", "ESP32 / C++"],
    image: "/images/projects/mediamigo/cover.webp",
    imagePosition: "center 15%",
    links: {
      repo: "https://github.com/kendra-svg/rocketduo-expocenfo-25",
    },
    i18n: {
      es: {
        tagline: "Un asistente para el cuidado de adultos mayores",
        description:
          "Un familiar escribe en lenguaje natural (“mi abuela toma aspirina a las 6 p.m.”) y la IA lo convierte en un recordatorio estructurado que un dispositivo ESP32 reproduce en voz a la hora indicada. Suma botón de emergencia que avisa al cuidador por SMS y alertas según el clima.",
        role: "Equipo de 3 · OpenAI, Twilio y ESP32",
        award: "3.er lugar · ExpoCenfo 2025",
      },
      en: {
        tagline: "An assistant for elderly care",
        description:
          "A family member writes in plain language (“grandma takes aspirin at 6 p.m.”) and the AI turns it into a structured reminder that an ESP32 device reads aloud at the right time. It adds an emergency button that alerts the caregiver by SMS and weather-based alerts.",
        role: "Team of 3 · OpenAI, Twilio and ESP32",
        award: "3rd place · ExpoCenfo 2025",
      },
    },
    caseStudy: {
      voice: "tech",
      flow: "mediamigo",
      images: [
        {
          src: "/images/projects/mediamigo/circuito-3.webp",
          position: "center 30%",
          alt: {
            es: "Montaje completo del dispositivo dentro de su carcasa",
            en: "The full device assembled inside its enclosure",
          },
        },
        {
          src: "/images/projects/mediamigo/circuito-1.webp",
          alt: {
            es: "Protoboard con LEDs, botones y buzzer del prototipo",
            en: "Breadboard with the prototype's LEDs, buttons and buzzer",
          },
        },
        {
          src: "/images/projects/mediamigo/circuito-2.webp",
          alt: {
            es: "Placa ESP32 que ejecuta y reproduce los recordatorios",
            en: "ESP32 board that runs and plays the reminders",
          },
        },
      ],
      i18n: {
        es: {
          summary:
            "MediAmigo convierte una frase en lenguaje natural en un recordatorio de medicación que un dispositivo ESP32 reproduce en voz a la hora exacta, para que un adulto mayor no dependa de recordarlo por su cuenta ni de la presencia constante de un cuidador.",
          challenge: [
            "Las personas mayores que viven solas suelen olvidar sus medicamentos, lo que deriva en complicaciones y hospitalizaciones evitables. Las soluciones existentes piden conectividad constante, interfaces complejas o suscripciones: nada amigable para este grupo.",
            "La meta fue reducir al mínimo la interacción del adulto mayor. El cuidador escribe en lenguaje natural (“mi abuela toma enalapril a las 8 a.m.”) y el sistema se encarga del resto: estructura la indicación con IA, la convierte en voz y la reproduce en el dispositivo a la hora indicada.",
          ],
          myRole:
            "Equipo de 3 personas (RocketDuo). Colaboré en la integración con OpenAI y Twilio y en el código del ESP32, sobre todo en sesiones virtuales trabajando junto al equipo en su código. Por eso hay pocos commits a mi nombre.",
          learned:
            "Integrar IA con hardware es una combinación increíble: se pueden crear muchísimas cosas que facilitan tareas del día a día.",
          features: [
            {
              title: "Lenguaje natural → recordatorio estructurado",
              body: "Una frase como “mi abuela toma aspirina a las 6 p.m.” se procesa con GPT-3.5 y se convierte en un JSON con hora, medicamento y mensaje.",
            },
            {
              title: "Voz natural en español",
              body: "Azure Text-to-Speech genera un audio con voz clara y humanizada que el dispositivo reproduce a la hora exacta.",
            },
            {
              title: "Dispositivo ESP32 con LEDs y buzzer",
              body: "El ESP32 descarga la configuración y acompaña cada recordatorio con audio por altavoz y señales visuales y sonoras.",
            },
            {
              title: "Botones de estado y emergencia",
              body: "Tres botones (emergencia, tristeza, hambre). El de emergencia envía un SMS al cuidador mediante Twilio.",
            },
            {
              title: "Alertas según el clima",
              body: "Un sensor de temperatura dispara mensajes según el ambiente, como abrigarse o hidratarse.",
            },
            {
              title: "Claves de API protegidas",
              body: "Las credenciales se manejan con variables de entorno, fuera del repositorio.",
            },
          ],
        },
        en: {
          summary:
            "MediAmigo turns a plain-language sentence into a medication reminder that an ESP32 device reads aloud at the exact time, so an older adult doesn't have to remember it alone or depend on a caregiver being present.",
          challenge: [
            "Older adults who live alone often forget their medication, which leads to avoidable complications and hospitalizations. Existing solutions demand constant connectivity, complex interfaces, or subscriptions: none of them friendly for this group.",
            "The goal was to minimize how much the older adult has to interact. The caregiver writes in plain language (“grandma takes enalapril at 8 a.m.”) and the system handles the rest: it structures the instruction with AI, turns it into speech, and plays it on the device at the right time.",
          ],
          myRole:
            "A team of 3 (RocketDuo). I collaborated on the OpenAI and Twilio integration and on the ESP32 code, mostly in virtual sessions working alongside the team on their code. That's why there are few commits under my name.",
          learned:
            "Combining AI with hardware is an amazing mix: you can build so many things that make everyday tasks easier.",
          features: [
            {
              title: "Natural language → structured reminder",
              body: "A sentence like “grandma takes aspirin at 6 p.m.” is processed with GPT-3.5 and turned into JSON with time, medication, and message.",
            },
            {
              title: "Natural Spanish voice",
              body: "Azure Text-to-Speech generates clear, human-sounding audio that the device plays back at the exact time.",
            },
            {
              title: "ESP32 device with LEDs and buzzer",
              body: "The ESP32 downloads the configuration and pairs each reminder with speaker audio plus visual and sound cues.",
            },
            {
              title: "Status and emergency buttons",
              body: "Three buttons (emergency, sadness, hunger). The emergency one sends an SMS to the caregiver through Twilio.",
            },
            {
              title: "Weather-based alerts",
              body: "A temperature sensor triggers environment-aware messages, like dressing warmly or staying hydrated.",
            },
            {
              title: "Protected API keys",
              body: "Credentials are handled with environment variables, kept out of the repository.",
            },
          ],
        },
      },
    },
  },
  {
    slug: "quitsmoke",
    name: "QuitSmoke",
    year: "2023",
    featured: true,
    tags: ["Spring Boot", "Angular", "Spring Security", "JWT", "AWS EC2", "Arduino"],
    links: {
      repo: "https://github.com/Unxpected155/QuitSmoke-FrontEnd",
      repoBackend: "https://github.com/Unxpected155/QuitSmoke-Backend",
    },
    i18n: {
      es: {
        tagline: "App conectada para dejar de fumar",
        description:
          "Aplicación web con hardware conectado para acompañar a quienes quieren dejar de fumar, con autenticación segura (Spring Security + JWT) y backend desplegado en AWS EC2.",
        role: "Equipo de 5 · Frontend y backend",
        award: "3.er lugar · ExpoCenfo 2023",
      },
      en: {
        tagline: "A connected app to quit smoking",
        description:
          "A web app with connected hardware to support people quitting smoking, with secure authentication (Spring Security + JWT) and a backend deployed on AWS EC2.",
        role: "Team of 5 · Frontend and backend",
        award: "3rd place · ExpoCenfo 2023",
      },
    },
    caseStudy: {
      voice: "tech",
      images: [],
      i18n: {
        es: {
          summary:
            "QuitSmoke acompaña a quien quiere dejar de fumar con una app web conectada a un dispositivo wearable: mide el avance real, lo traduce en días sin fumar y dinero ahorrado, y lo premia con logros y recompensas para sostener la motivación día a día.",
          challenge: [
            "Dejar de fumar fracasa casi siempre por lo mismo: la motivación se apaga cuando el progreso es invisible y la persona lo enfrenta en soledad. Llevar la cuenta mental de los “días sin fumar” no alcanza para sostener un hábito tan difícil.",
            "QuitSmoke ataca ese problema haciendo el avance tangible y social. Un wearable basado en Arduino envía lecturas que el backend convierte en métricas concretas (días sin fumar, dinero ahorrado) y en un sistema de logros y recompensas, sumando eventos de apoyo y un asistente para no dejar al usuario solo en el camino. Fue mi primer proyecto full-stack de extremo a extremo: Angular en el front, Spring Boot en el back, autenticación con JWT y despliegue en la nube.",
          ],
          myRole:
            "Equipo de 5 personas. Trabajé en frontend y backend, con foco en la seguridad: el login con Spring Security y JWT, los permisos por rol y la recuperación de contraseña. También construí el sistema de logros por racha sin fumar y el módulo de eventos, programé en C++ la lectura de los sensores de Arduino, me encargué del despliegue e integré las ramas del equipo.",
          learned:
            "Aprendí cómo funcionan Spring Security y JWT, a implementar permisos por rol y recuperación de contraseña con códigos OTP, y a programar el Arduino en C++.",
          features: [
            {
              title: "Hardware conectado para medir el avance",
              body: "Un dispositivo wearable con Arduino envía sus lecturas a la API (/api/sensor-readings), que las asocia a cada usuario y las usa para calcular el progreso.",
            },
            {
              title: "Tablero de progreso",
              body: "Días sin fumar, dinero ahorrado y salud, visualizados con gráficas (Chart.js) y reportes que se exportan a PDF desde el navegador.",
            },
            {
              title: "Logros y tienda de recompensas",
              body: "Insignias por hitos (1, 7, 15, 30, 90… hasta 365 días sin fumar) y puntos canjeables por productos, para convertir la constancia en recompensa.",
            },
            {
              title: "Autenticación segura",
              body: "Spring Security + JWT con contraseñas cifradas (BCrypt) y sesiones stateless; activación de cuenta y recuperación de contraseña por correo, además de inicio de sesión con Google.",
            },
            {
              title: "Comunidad y eventos",
              body: "Catálogo de eventos de apoyo con inscripción, para que dejar de fumar no sea un proceso solitario.",
            },
            {
              title: "Backend en producción",
              body: "API REST en Spring Boot desplegada en AWS EC2, con integración continua mediante GitHub Actions y un front en Angular servido aparte.",
            },
          ],
        },
        en: {
          summary:
            "QuitSmoke supports people trying to quit smoking through a web app paired with a wearable device: it measures real progress, turns it into smoke-free days and money saved, and rewards it with achievements to keep motivation alive day to day.",
          challenge: [
            "Quitting smoking tends to fail for the same reasons: motivation fades when progress is invisible, and people face it alone. Keeping a mental tally of “smoke-free days” isn't enough to sustain such a hard habit.",
            "QuitSmoke tackles that by making progress tangible and social. An Arduino-based wearable sends readings that the backend turns into concrete metrics (smoke-free days, money saved) and into a system of achievements and rewards, adding support events and an assistant so the user isn't left on their own. It was my first end-to-end full-stack project: Angular on the front, Spring Boot on the back, JWT authentication, and a cloud deployment.",
          ],
          myRole:
            "A team of 5. I worked on frontend and backend with a focus on security: login with Spring Security and JWT, role-based permissions and password recovery. I also built the achievements system based on smoke-free streaks and the events module, wrote the C++ code that reads the Arduino sensors, handled the deployment and merged the team's branches.",
          learned:
            "I learned how Spring Security and JWT work, how to implement role-based permissions and password recovery with OTP codes, and how to program the Arduino in C++.",
          features: [
            {
              title: "Connected hardware to measure progress",
              body: "A wearable device built on Arduino sends its readings to the API (/api/sensor-readings), which ties them to each user and uses them to compute progress.",
            },
            {
              title: "Progress dashboard",
              body: "Smoke-free days, money saved, and health, visualized with charts (Chart.js) and reports exported to PDF straight from the browser.",
            },
            {
              title: "Achievements and rewards shop",
              body: "Milestone badges (1, 7, 15, 30, 90… up to 365 smoke-free days) and points redeemable for products, turning consistency into a reward.",
            },
            {
              title: "Secure authentication",
              body: "Spring Security + JWT with hashed passwords (BCrypt) and stateless sessions; email-based account activation and password recovery, plus Google sign-in.",
            },
            {
              title: "Community and events",
              body: "A catalog of support events with sign-up, so quitting smoking isn't a solitary process.",
            },
            {
              title: "Backend in production",
              body: "A Spring Boot REST API deployed on AWS EC2, with continuous integration through GitHub Actions and an Angular front served separately.",
            },
          ],
        },
      },
    },
  },
  {
    slug: "finanzas",
    name: "Mi app de finanzas",
    year: "2026",
    featured: false,
    tags: ["Java 25", "Spring Boot", "PostgreSQL", "React", "TypeScript", "PWA", "Docker"],
    links: {},
    i18n: {
      es: {
        tagline: "La app que construí para las finanzas de mi casa",
        description: "Gastos y presupuesto del mes, en el celular y sin contraseñas.",
        role: "Proyecto propio · Diseño y desarrollo",
      },
      en: {
        tagline: "The app I built for my household's finances",
        description: "Expenses and the monthly budget, on the phone and without passwords.",
        role: "My own project · Design and development",
      },
    },
    caseStudy: {
      voice: "owner",
      showcase: {
        phones: ["/proyectos/finanzas/movimientos-claro.webp", "/proyectos/finanzas/plan-oscuro.webp"],
        alt: {
          es: [
            "Pantalla de movimientos de la app, con los gastos del mes ordenados por día",
            "Pantalla del presupuesto del mes en modo oscuro",
          ],
          en: [
            "Transactions screen of the app, with the month's expenses grouped by day",
            "Monthly budget screen in dark mode",
          ],
        },
      },
      images: [],
      i18n: {
        es: {
          summary:
            "Mi primer cliente fui yo. Construí esta app para llevar mis finanzas y las de mi hogar: anoto lo que gasto, veo cuánto me queda en el mes y comparo contra meses anteriores.",
          challenge: [],
          story: [
            {
              title: "Por qué la hice",
              body: "Quería llevar el dinero personal y el de la casa en un solo lugar, a mi manera. Ninguna app se ajustaba a cómo lo manejamos, así que la construí pensando en cómo la uso de verdad.",
            },
            {
              title: "Lo que hace",
              body: "Cada persona tiene su espacio personal y, en pareja, comparten La casa. Anoto gastos, armo el presupuesto del mes y veo cuánto queda, en colones y en dólares.",
            },
            {
              title: "Cómo se usa hoy",
              body: "Funciona en el celular como una app y se entra con la huella o la cara, sin contraseñas. Es privada: solo se abre desde nuestros dispositivos y no está publicada en internet.",
            },
          ],
          features: [
            {
              title: "Entrada solo con passkeys",
              body: "Face ID, huella o Windows Hello, sin contraseñas. Códigos de inscripción de un solo uso y códigos de recuperación.",
            },
            {
              title: "Sesiones cortas",
              body: "La sesión vence tras 30 minutos sin uso, y las acciones delicadas piden haber usado la passkey hace menos de 5 minutos.",
            },
            {
              title: "Cada espacio, aislado en la base de datos",
              body: "PostgreSQL con Row Level Security por espacio, roles separados para migraciones y para la app, y una bitácora de auditoría a la que solo se le puede agregar.",
            },
            {
              title: "Solo en red privada",
              body: "Se accede por Tailscale; el sitio no está expuesto a internet.",
            },
            {
              title: "Dependencias vigiladas",
              body: "Dependabot propone las actualizaciones de librerías, y cada cambio pasa por el análisis de seguridad antes de entrar.",
            },
            {
              title: "Laboratorio de seguridad",
              body: "La uso para aprender seguridad de aplicaciones: GitHub Advanced Security (CodeQL) en cada cambio, pruebas con Testcontainers e imagen Docker.",
            },
          ],
        },
        en: {
          summary:
            "My first client was me. I built this app to run my own and my household's finances: I log what I spend, see how much I have left this month and compare it with previous months.",
          challenge: [],
          story: [
            {
              title: "Why I built it",
              body: "I wanted personal and household money in one place, my way. No app fit how we handle it, so I built it around how I actually use it.",
            },
            {
              title: "What it does",
              body: "Each person has a personal space and, as a couple, we share The house. I log expenses, plan the month's budget and see what's left, in colones and dollars.",
            },
            {
              title: "How it's used today",
              body: "It works on the phone like an app and you sign in with your fingerprint or face, no passwords. It's private: it only opens from our devices and isn't published on the internet.",
            },
          ],
          features: [
            {
              title: "Passkey-only sign-in",
              body: "Face ID, fingerprint or Windows Hello, no passwords. One-time enrollment codes and recovery codes.",
            },
            {
              title: "Short sessions",
              body: "A session expires after 30 minutes of inactivity, and sensitive actions require a passkey used within the last 5 minutes.",
            },
            {
              title: "Each space isolated in the database",
              body: "PostgreSQL with Row Level Security per space, separate roles for migrations and for the app, and an append-only audit log.",
            },
            {
              title: "Private network only",
              body: "Accessed through Tailscale; the site isn't exposed to the internet.",
            },
            {
              title: "Watched dependencies",
              body: "Dependabot proposes library updates, and every change goes through security analysis before it lands.",
            },
            {
              title: "A security lab",
              body: "I use it to learn application security: GitHub Advanced Security (CodeQL) on every change, tests with Testcontainers and a Docker image.",
            },
          ],
        },
      },
    },
  },
];

// Featured projects, most recent first (keeps the section in chronological order).
export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => Number(b.year) - Number(a.year));
