import type { Lang } from "../types";

/** Copy for the "Sistema a la medida" service page (offer: brand doc 94). */
export type SystemServiceCopy = {
  metaTitle: string;
  metaDescription: string;
  label: string;
  title: string;
  pain: string;
  lead: string;
  reassurance: string;
  waMessage: string;
  /** Animation: scattered notes come together into one app (illustrative business). */
  contrast: { heading: string; body: string };
  chaos: {
    notebook: { title: string; lines: string[] };
    sheet: { title: string; rows: [string, string][] };
    chat: string;
    app: { title: string; items: { who: string; what: string; state: string; tone: "ok" | "work" | "warn" }[]; alert: string };
    replay: string;
  };
  build: { heading: string; items: { title: string; body: string }[]; all: string };
  diagnosis: { heading: string; lead: string; items: { title: string; body: string }[]; terms: string };
  phases: { heading: string; items: string[]; body: string };
  proof: { heading: string; meta: string; name: string; body: string; link: string; more: string };
  security: { heading: string; items: string[] };
  care: { heading: string; lead: string; items: { title: string; body: string }[]; terms: string };
  faq: { heading: string; items: { q: string; a: string }[] };
  close: { heading: string; body: string; response: string };
};

export const systemService: Record<Lang, SystemServiceCopy> = {
  es: {
    metaTitle: "Sistema a la medida para tu negocio en Costa Rica · Gabriel Porras",
    metaDescription:
      "Pedidos, inventario, citas o clientes en un solo lugar, hecho a la forma en que trabajas y usable desde el celular. Empieza con un diagnóstico con precio y fecha cerrados.",
    label: "Servicios · Sistema a la medida",
    title: "Sistema a la medida de tu negocio",
    pain: "«Llevo todo en Excel, cuadernos o WhatsApp.»",
    lead: "Junto en un solo lugar lo que hoy tienes regado: pedidos, inventario, citas o clientes. Lo usas desde el celular como una app, hecho a la forma en que trabajas.",
    reassurance: "La primera conversación es gratis. Antes de construir, un diagnóstico te dice qué hacer primero, con precio y fecha cerrados.",
    waMessage: "Hola Gabriel, me interesa un sistema para mi negocio.",
    contrast: {
      heading: "¿Dónde está hoy la información de tu negocio?",
      body: "Así se ve cuando todo vive en un solo lugar.",
    },
    chaos: {
      notebook: { title: "Pedidos", lines: ["Ana: 2 queques, sáb", "Marco: torta ¿viernes?", "Luis: pagó?"] },
      sheet: { title: "Inventario", rows: [["Harina", "3"], ["Azúcar", "?"], ["Cajas", "12"]] },
      chat: "¿Ya está listo mi pedido?",
      app: {
        title: "Pedidos de hoy",
        items: [
          { who: "Ana", what: "2 queques", state: "Listo", tone: "ok" },
          { who: "Marco", what: "1 torta", state: "En horno", tone: "work" },
          { who: "Luis", what: "Pagado", state: "Entregar", tone: "ok" },
        ],
        alert: "Harina: quedan 3 kg",
      },
      replay: "Ver de nuevo",
    },
    build: {
      heading: "Lo que puedo construir para ti",
      items: [
        { title: "Pedidos y entregas", body: "Quién pidió qué, para cuándo y si ya pagó." },
        { title: "Inventario", body: "Lo que tienes, lo que se acaba y un aviso antes de quedarte sin nada." },
        { title: "Citas y agenda", body: "Tus clientes reservan y tú ves el día completo." },
        { title: "Clientes", body: "Su historial, lo que compran y cuándo volver a escribirles." },
        { title: "Finanzas del negocio", body: "Lo que entra, lo que sale y cuánto te queda." },
      ],
      all: "¿Quieres todo junto? Se puede, y se construye por partes.",
    },
    diagnosis: {
      heading: "Empezamos con un diagnóstico",
      lead: "En una o dos reuniones entiendo cómo trabajas hoy. Al final te entrego:",
      items: [
        { title: "Cómo trabajas hoy.", body: "Un dibujo simple de tu proceso y de dónde se te va el tiempo o el dinero." },
        { title: "Qué construir primero.", body: "Lo que más te duele, no un sistema enorme de una vez." },
        { title: "Precio y fecha cerrados.", body: "Para esa primera fase, antes de empezar." },
      ],
      terms: "El diagnóstico tiene un costo y se descuenta del proyecto si seguimos. Si no seguimos, el plan es tuyo.",
    },
    phases: {
      heading: "Se construye por fases",
      items: ["Diagnóstico", "Fase 1: lo más urgente", "Lo usas y me dices", "Las siguientes fases"],
      body: "Empiezas a usarlo pronto y cada fase se apoya en lo que ya funciona.",
    },
    proof: {
      heading: "Un sistema que ya se usa todos los días",
      meta: "Proyecto propio · En uso desde 2026",
      name: "Las finanzas de una casa, en un solo lugar",
      body: "Ninguna app se ajustaba a cómo manejamos el dinero en mi casa, así que construí una. Cada persona anota sus gastos, armamos el presupuesto del mes y vemos cuánto queda, en colones y en dólares, desde el celular.",
      link: "Ver el caso",
      more: "Ver más proyectos técnicos",
    },
    security: {
      heading: "Tus datos, protegidos",
      items: [
        "Entras con tu huella o tu cara, sin contraseñas que se olvidan.",
        "Cada persona ve solo lo que le toca.",
        "Respaldos para que nada se pierda.",
        "Reviso la seguridad en cada cambio.",
      ],
    },
    care: {
      heading: "Después de la entrega, yo me encargo",
      lead: "Decides si lo mantienes con una cuota mensual.",
      items: [
        { title: "En línea, seguro y con respaldos.", body: "El servidor y las actualizaciones a mi cargo." },
        { title: "Si algo falla, me entero yo primero.", body: "Te aviso y lo resuelvo." },
        { title: "Un reporte cada mes.", body: "Cómo se está usando y qué conviene mejorar." },
        { title: "Hasta 3 ajustes al mes.", body: "Un campo nuevo, un reporte, un cambio en una pantalla." },
      ],
      terms: "Cancelas cuando quieras, sin multa. El sistema y tus datos siguen siendo tuyos.",
    },
    faq: {
      heading: "Preguntas frecuentes",
      items: [
        { q: "¿Cuánto cuesta?", a: "Depende de lo que necesites. Por eso empezamos con un diagnóstico: al final te doy precio y fecha cerrados de la primera fase. El costo del diagnóstico se descuenta si seguimos." },
        { q: "¿Cuánto tarda?", a: "Cada fase tiene su fecha, que te doy junto con el precio. Empiezas a usar la primera fase antes de que el sistema esté completo." },
        { q: "¿Por qué no uso un programa que ya existe?", a: "Si uno te funciona bien, úsalo. Un sistema a la medida tiene sentido cuando los programas que existen te obligan a trabajar a su manera, o cuando pagas varias suscripciones que no se hablan entre sí." },
        { q: "¿Necesito saber de tecnología?", a: "No. Te lo entrego listo y te enseño a usarlo. Si algo no queda claro, me escribes." },
        { q: "¿Funciona en el celular?", a: "Sí. Se instala como una app y también funciona en la computadora." },
        { q: "¿Lo pueden usar mis empleados?", a: "Sí. Cada persona entra con su propio acceso y ve solo lo que le toca." },
        { q: "¿De quién son el sistema y los datos?", a: "Tuyos. Si un día quieres cambiar de proveedor, te los llevas." },
        { q: "¿Puedo empezar con algo pequeño?", a: "Sí, y es lo que recomiendo: la primera fase resuelve lo que más te duele y después crecemos por partes." },
        { q: "¿Y una tienda en línea con pagos?", a: "También la construyo como sistema a la medida: catálogo, carrito y pagos, conectados a tus pedidos e inventario." },
      ],
    },
    close: {
      heading: "Hablemos.",
      body: "Cuéntame cómo llevas hoy tu negocio y te digo por dónde empezaría.",
      response: "Te respondo en menos de 24 horas.",
    },
  },
  en: {
    metaTitle: "A custom system for your business in Costa Rica · Gabriel Porras",
    metaDescription:
      "Orders, inventory, appointments or customers in one place, built around how you work and usable from your phone. It starts with an assessment with a fixed price and date.",
    label: "Services · A custom system",
    title: "A system built around your business",
    pain: "«I run everything on spreadsheets, notebooks or WhatsApp.»",
    lead: "I bring what's scattered today into one place: orders, inventory, appointments or customers. You use it from your phone like an app, built around how you work.",
    reassurance: "The first conversation is free. Before building, an assessment tells you what to do first, with a fixed price and date.",
    waMessage: "Hi Gabriel, I'm interested in a system for my business.",
    contrast: {
      heading: "Where does your business information live today?",
      body: "This is what it looks like when everything lives in one place.",
    },
    chaos: {
      notebook: { title: "Orders", lines: ["Ana: 2 cakes, Sat", "Marco: cake, Friday?", "Luis: paid?"] },
      sheet: { title: "Inventory", rows: [["Flour", "3"], ["Sugar", "?"], ["Boxes", "12"]] },
      chat: "Is my order ready yet?",
      app: {
        title: "Today's orders",
        items: [
          { who: "Ana", what: "2 cakes", state: "Ready", tone: "ok" },
          { who: "Marco", what: "1 cake", state: "Baking", tone: "work" },
          { who: "Luis", what: "Paid", state: "Deliver", tone: "ok" },
        ],
        alert: "Flour: 3 kg left",
      },
      replay: "Watch again",
    },
    build: {
      heading: "What I can build for you",
      items: [
        { title: "Orders and deliveries", body: "Who ordered what, for when, and whether they paid." },
        { title: "Inventory", body: "What you have, what's running out, and a warning before you run dry." },
        { title: "Appointments", body: "Your customers book and you see the whole day." },
        { title: "Customers", body: "Their history, what they buy and when to reach out again." },
        { title: "Business finances", body: "What comes in, what goes out and what you have left." },
      ],
      all: "Want it all together? You can, and it's built in parts.",
    },
    diagnosis: {
      heading: "We start with an assessment",
      lead: "In one or two meetings I learn how you work today. At the end you get:",
      items: [
        { title: "How you work today.", body: "A simple drawing of your process and where time or money slips away." },
        { title: "What to build first.", body: "What hurts most, not a huge system all at once." },
        { title: "A fixed price and date.", body: "For that first phase, before we start." },
      ],
      terms: "The assessment has a cost, which comes off the project if we continue. If we don't, the plan is yours.",
    },
    phases: {
      heading: "It's built in phases",
      items: ["Assessment", "Phase 1: the most urgent", "You use it and tell me", "The next phases"],
      body: "You start using it early, and each phase builds on what already works.",
    },
    proof: {
      heading: "A system that's used every day",
      meta: "My own project · In use since 2026",
      name: "A household's finances, in one place",
      body: "No app fit how we handle money at home, so I built one. Each person logs their expenses, we set the month's budget and see what's left, in colones and dollars, from the phone.",
      link: "See the case",
      more: "See more technical projects",
    },
    security: {
      heading: "Your data, protected",
      items: [
        "You sign in with your fingerprint or face, no passwords to forget.",
        "Each person sees only what they need.",
        "Backups so nothing gets lost.",
        "I review security with every change.",
      ],
    },
    care: {
      heading: "After launch, I take care of it",
      lead: "You decide whether to keep it for a monthly fee.",
      items: [
        { title: "Online, secure and backed up.", body: "The server and the updates handled by me." },
        { title: "If something breaks, I know first.", body: "I let you know and fix it." },
        { title: "A report every month.", body: "How it's being used and what's worth improving." },
        { title: "Up to 3 adjustments a month.", body: "A new field, a report, a change to a screen." },
      ],
      terms: "Cancel any time, no penalty. The system and your data stay yours.",
    },
    faq: {
      heading: "Questions",
      items: [
        { q: "How much does it cost?", a: "It depends on what you need. That's why we start with an assessment: at the end I give you a fixed price and date for the first phase. The assessment's cost comes off if we continue." },
        { q: "How long does it take?", a: "Each phase has its own date, which I give you with the price. You start using the first phase before the whole system is done." },
        { q: "Why not use software that already exists?", a: "If one works well for you, use it. A custom system makes sense when existing software forces you to work its way, or when you pay for several subscriptions that don't talk to each other." },
        { q: "Do I need to know about technology?", a: "No. I hand it over ready and teach you how to use it. If something isn't clear, message me." },
        { q: "Does it work on my phone?", a: "Yes. It installs like an app and also works on a computer." },
        { q: "Can my staff use it?", a: "Yes. Each person signs in with their own access and sees only what they need." },
        { q: "Who owns the system and the data?", a: "You do. If you ever want to change providers, you take them with you." },
        { q: "Can I start with something small?", a: "Yes, and I recommend it: the first phase solves what hurts most, and then we grow in parts." },
        { q: "What about an online store with payments?", a: "I build that as a custom system too: catalog, cart and payments, connected to your orders and inventory." },
      ],
    },
    close: {
      heading: "Let's talk.",
      body: "Tell me how you run your business today and I'll tell you where I'd start.",
      response: "I reply within 24 hours.",
    },
  },
};
