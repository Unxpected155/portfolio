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
};

export type CaseStudy = {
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
      galleryLabel: { es: "El trabajo", en: "The work" },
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
            "Una landing de una sola página para D'Kolor, empresa de pintura y remodelación en Jacksonville (EE.UU.), diseñada para convertir visitas en presupuestos: comparador interactivo antes/después, catálogo de servicios con foto, prueba social y un formulario validado con contacto directo por WhatsApp. Bilingüe y pensada primero para móvil.",
          challenge: [
            "D'Kolor dependía del boca a boca y no tenía presencia web: un cliente potencial no tenía dónde ver su trabajo ni una forma rápida de pedir presupuesto. El reto no era solo “tener un sitio”, sino uno que convirtiera visitas en contactos reales.",
            "Diseñé y desarrollé una landing de una página centrada en la conversión. El trabajo manda: un comparador antes/después deja ver la transformación con solo arrastrar, los servicios se muestran con foto, y toda ruta lleva a un único objetivo —pedir presupuesto— por formulario validado o por WhatsApp en un toque. Bilingüe (español/inglés) y mobile-first, porque la mayoría llega desde el teléfono.",
          ],
          features: [
            {
              title: "Comparador antes/después interactivo",
              body: "Un control deslizante que se arrastra para revelar la transformación en fachadas, interiores y baños: la prueba de calidad más directa, sin palabras.",
            },
            {
              title: "Catálogo de servicios",
              body: "Ocho servicios —pintura exterior e interior, gabinetes, lavado a presión, cercas de madera, reparación de techos, pisos PVC y puertas y ventanas— presentados con foto e icono.",
            },
            {
              title: "Formulario validado",
              body: "Captura de prospectos con validación en tiempo real (nombre, teléfono y correo con formato verificado mediante Zod), para no perder contactos por datos mal escritos.",
            },
            {
              title: "Contacto directo por WhatsApp",
              body: "Botón flotante y enlaces con mensaje prellenado: el canal que el cliente de verdad usa, a un solo toque, además de teléfono en español e inglés.",
            },
            {
              title: "Prueba social y confianza",
              body: "Una barra de confianza (licenciados y asegurados, negocio familiar, presupuestos gratis y ubicación) despeja dudas antes de que la persona contacte.",
            },
            {
              title: "Bilingüe y mobile-first",
              body: "Todo el sitio en español e inglés y optimizado para móvil, con animaciones medidas (Framer Motion) que guían la atención sin estorbar.",
            },
          ],
        },
        en: {
          summary:
            "A one-page landing for D'Kolor, a painting and remodeling company in Jacksonville (USA), built to turn visits into estimate requests: an interactive before/after slider, a photo-rich service catalog, social proof, and a validated form with direct WhatsApp contact. Bilingual and mobile-first.",
          challenge: [
            "D'Kolor relied on word of mouth and had no web presence: a prospective client had nowhere to see their work or a fast way to request an estimate. The goal wasn't just to “have a site,” but one that turned visits into real leads.",
            "I designed and built a one-page, conversion-focused landing. The work speaks first: a before/after slider reveals each transformation with a drag, services are shown with photos, and every path leads to a single goal —request an estimate— through a validated form or one-tap WhatsApp. Bilingual (Spanish/English) and mobile-first, because most visitors arrive on a phone.",
          ],
          features: [
            {
              title: "Interactive before/after slider",
              body: "A draggable slider that reveals the transformation on exteriors, interiors, and bathrooms: the most direct proof of quality, no words needed.",
            },
            {
              title: "Service catalog",
              body: "Eight services —exterior and interior painting, cabinets, pressure washing, wood fences, roof repair, PVC flooring, and doors and windows— presented with photo and icon.",
            },
            {
              title: "Validated form",
              body: "Lead capture with real-time validation (name, phone, and email checked for format via Zod), so contacts aren't lost to mistyped details.",
            },
            {
              title: "Direct WhatsApp contact",
              body: "A floating button and links with a prefilled message: the channel clients actually use, one tap away, plus phone lines in Spanish and English.",
            },
            {
              title: "Social proof and trust",
              body: "A trust bar (licensed and insured, family-owned, free estimates, and location) clears doubts before the person reaches out.",
            },
            {
              title: "Bilingual and mobile-first",
              body: "The whole site in Spanish and English and optimized for mobile, with measured animations (Framer Motion) that guide attention without getting in the way.",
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
        role: "Equipo RocketDuo · Integraciones y lógica de recordatorios",
        award: "3.er lugar · ExpoCenfo 2025",
      },
      en: {
        tagline: "An assistant for elderly care",
        description:
          "A family member writes in plain language (“grandma takes aspirin at 6 p.m.”) and the AI turns it into a structured reminder that an ESP32 device reads aloud at the right time. It adds an emergency button that alerts the caregiver by SMS and weather-based alerts.",
        role: "RocketDuo team · Integrations and reminder logic",
        award: "3rd place · ExpoCenfo 2025",
      },
    },
    caseStudy: {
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
        role: "Proyecto en equipo · Desarrollo full-stack",
        award: "3.er lugar · ExpoCenfo 2023",
      },
      en: {
        tagline: "A connected app to quit smoking",
        description:
          "A web app with connected hardware to support people quitting smoking, with secure authentication (Spring Security + JWT) and a backend deployed on AWS EC2.",
        role: "Team project · Full-stack development",
        award: "3rd place · ExpoCenfo 2023",
      },
    },
    caseStudy: {
      images: [],
      i18n: {
        es: {
          summary:
            "QuitSmoke acompaña a quien quiere dejar de fumar con una app web conectada a un dispositivo wearable: mide el avance real, lo traduce en días sin fumar y dinero ahorrado, y lo premia con logros y recompensas para sostener la motivación día a día.",
          challenge: [
            "Dejar de fumar fracasa casi siempre por lo mismo: la motivación se apaga cuando el progreso es invisible y la persona lo enfrenta en soledad. Llevar la cuenta mental de los “días sin fumar” no alcanza para sostener un hábito tan difícil.",
            "QuitSmoke ataca ese problema haciendo el avance tangible y social. Un wearable basado en Arduino envía lecturas que el backend convierte en métricas concretas —días sin fumar, dinero ahorrado— y en un sistema de logros y recompensas, sumando eventos de apoyo y un asistente para no dejar al usuario solo en el camino. Fue mi primer proyecto full-stack de extremo a extremo: Angular en el front, Spring Boot en el back, autenticación con JWT y despliegue en la nube.",
          ],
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
            "QuitSmoke tackles that by making progress tangible and social. An Arduino-based wearable sends readings that the backend turns into concrete metrics —smoke-free days, money saved— and into a system of achievements and rewards, adding support events and an assistant so the user isn't left on their own. It was my first end-to-end full-stack project: Angular on the front, Spring Boot on the back, JWT authentication, and a cloud deployment.",
          ],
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
];

// Featured projects, most recent first (keeps the section in chronological order).
export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => Number(b.year) - Number(a.year));
