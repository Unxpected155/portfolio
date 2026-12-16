import type { Lang } from "../types";

/** Full copy for the "Página web para tu negocio" service page (brand doc 93). */
export type WebServiceCopy = {
  metaTitle: string;
  metaDescription: string;
  label: string;
  title: string;
  pain: string;
  lead: string;
  reassurance: string;
  contrast: { heading: string; body: string };
  /** The four promises; animation B lights each one as its part appears in the phone. */
  get: { heading: string; pillars: { title: string; body: string }[]; optionalLabel: string; optional: { title: string; body: string }[] };
  /** The example business used by both animations (illustrative, not a client). */
  demo: { query: string; business: string; tagline: string; domain: string; cta: string; message: string; found: string; care: string; result: string; replay: string };
  /** Two packages on the shared base; the second is the recommended one. */
  packages: {
    heading: string;
    base: string;
    recommended: string;
    items: { name: string; for: string; lead?: string; features: string[]; message: string; cta: string }[];
    extrasLabel: string;
    extras: string[];
  };
  care: { heading: string; lead: string; items: { title: string; body: string }[]; terms: string };
  proof: {
    heading: string;
    alli: { meta: string; name: string; body: string; link: string; testimonial: { quote: string; author: string } };
    dkolor: { meta: string; name: string; body: string; link: string };
  };
  steps: { heading: string; items: string[]; capacity: string };
  faq: { heading: string; items: { q: string; a: string }[] };
  close: { heading: string; body: string; response: string };
};

export const webService: Record<Lang, WebServiceCopy> = {
  es: {
    metaTitle: "Página web para tu negocio en Costa Rica · Gabriel Porras",
    metaDescription:
      "Te hago una página con tu estilo, que Google encuentra y que lleva a tus clientes a tu WhatsApp. Precio cerrado antes de empezar.",
    label: "Servicios · Página web",
    title: "Página web para tu negocio",
    pain: "«Nadie me encuentra en internet.»",
    lead: "Te hago una página con tu estilo, que Google encuentra y que lleva a tus clientes directo a tu WhatsApp.",
    reassurance: "Si seguimos con el proyecto, la consulta se descuenta. Antes de empezar te doy un precio cerrado.",
    contrast: {
      heading: "¿Qué aparece hoy cuando alguien busca lo que haces?",
      body: "Así se ve cuando la respuesta eres tú.",
    },
    demo: {
      query: "pastelería en Heredia",
      business: "Tu negocio",
      tagline: "Pasteles por encargo en Heredia",
      domain: "tunegocio.com",
      cta: "Escríbenos por WhatsApp",
      message: "Hola, vi tu página. ¿Me hacen un pastel para el sábado?",
      found: "Aparece en búsquedas",
      care: "En línea · segura · con respaldo",
      result: "Pasteles por encargo, entregas en Heredia. Escríbenos y cotiza en minutos.",
      replay: "Ver de nuevo",
    },
    get: {
      heading: "Lo que recibes",
      pillars: [
        { title: "Te encuentran en internet.", body: "La dejo preparada para que Google entienda qué haces y dónde estás." },
        { title: "Te escriben en un toque.", body: "Un botón directo a tu WhatsApp, con el mensaje ya escrito." },
        { title: "Es tuya, con tu nombre.", body: "Tu dominio y tu correo, a tu nombre, con tu estilo." },
        { title: "Yo me encargo de todo.", body: "Escribo los textos, ajusto lo que haga falta por 15 días sin costo y el primer mes de cuidado va incluido." },
      ],
      optionalLabel: "Si lo quieres",
      optional: [
        { title: "En dos idiomas, sin costo extra", body: "En español e inglés, para que también te encuentren turistas y clientes de afuera." },
        { title: "Ayuda para empezar en redes", body: "Te ayudo a preparar tus primeras publicaciones, como el primer reel de Alli." },
      ],
    },
    packages: {
      heading: "Elige cómo la quieres",
      base: "Los dos incluyen todo lo de arriba: tu estilo, WhatsApp, Google, tu dominio y tu correo, los textos, 15 días de ajustes y el primer mes de cuidado.",
      recommended: "Recomendada",
      items: [
        {
          name: "Esencial",
          for: "Para el que está empezando y necesita que lo encuentren.",
          features: ["Una página con todo: quién eres, qué ofreces, cómo trabajas y cómo contactarte.", "Los cambios los hago yo con el plan mensual."],
          message: "Hola Gabriel, me interesa la página Esencial para mi negocio.",
          cta: "Quiero la Esencial",
        },
        {
          name: "Completa",
          for: "Para el negocio que ya tiene clientes y trabajo que mostrar.",
          lead: "Todo lo de Esencial, y además:",
          features: ["Hasta 5 páginas: inicio, servicios, galería de trabajos, sobre ti y contacto.", "Panel para cambiar tú mismo fotos y precios.", "Tu ficha de Google Maps creada y conectada a tu página."],
          message: "Hola Gabriel, me interesa la página Completa para mi negocio.",
          cta: "Quiero la Completa",
        },
      ],
      extrasLabel: "Si lo necesitas, se agrega",
      extras: ["Citas o reservas en línea", "Menú o catálogo", "Más reseñas en Google"],
    },
    care: {
      heading: "Después de la entrega, yo me encargo",
      lead: "El primer mes va incluido. Después decides si lo mantienes con una cuota mensual.",
      items: [
        { title: "En línea, segura y con respaldos.", body: "El hosting, el dominio y el correo a mi cargo, con seguridad y actualizaciones al día." },
        { title: "Si algo falla, me entero yo primero.", body: "Te aviso y lo resuelvo." },
        { title: "Un reporte cada mes.", body: "Cuánta gente entró, de dónde vino y cuántos te escribieron." },
        { title: "Hasta 3 cambios al mes.", body: "Un texto, una foto, un precio o un horario. Aunque tengas panel, me escribes y lo hago." },
      ],
      terms: "Cancelas cuando quieras, sin multa. Tu página y tu dominio siguen siendo tuyos.",
    },
    proof: {
      heading: "Negocios que ya tienen la suya",
      alli: {
        meta: "Diseñadora gráfica · Costa Rica",
        name: "El portafolio de Alli",
        body: "Alli empezaba su emprendimiento de diseño y no tenía dónde mostrar su trabajo. Le hice su portafolio, allidisgraf.com, con su estilo, y ella misma lo actualiza. Con esa base abrió sus redes, y su primer reel, que preparamos juntos, llegó a 1,278 vistas.",
        link: "Ver allidisgraf.com",
        testimonial: {
          quote: "No solo se enfocó en que todo se viera bonito, sino en que cada elemento tuviera un propósito y transmitiera lo que quería comunicar. Recomiendo su trabajo por su creatividad, compromiso y dedicación.",
          author: "Alli · Diseñadora gráfica",
        },
      },
      dkolor: {
        meta: "Pintura y remodelación · Jacksonville, Estados Unidos",
        name: "D'Kolor Painting",
        body: "Una empresa familiar de pintura que dependía del boca a boca. Su sitio, en inglés y español, muestra el antes y el después de cada trabajo y lleva el presupuesto a WhatsApp con un toque.",
        link: "Ver el caso",
      },
    },
    steps: {
      heading: "Así trabajamos",
      items: ["Me cuentas tu negocio.", "Te doy precio y fecha.", "La construyo contigo.", "Te la entrego y te acompaño."],
      capacity: "Tomo pocos proyectos a la vez para dedicarle a cada uno el tiempo que necesita.",
    },
    faq: {
      heading: "Preguntas frecuentes",
      items: [
        { q: "¿Cuánto cuesta?", a: "Depende del paquete y de los extras que necesites. Tenerla en dos idiomas no cuesta más. En la consulta lo vemos y te doy un precio cerrado antes de empezar; si seguimos, lo que pagaste por la consulta se descuenta. Ese precio no cambia, a menos que tú pidas algo nuevo." },
        { q: "¿Cuánto tarda?", a: "Te doy la fecha de entrega junto con el precio. Mientras la construyo, te muestro avances." },
        { q: "Ya tengo Instagram, ¿para qué una página?", a: "Tus redes son prestadas: las reglas y el alcance los decide la plataforma. Tu página es tuya, Google la encuentra y reúne en un solo lugar tu trabajo, cómo contactarte y dónde estás. Las dos se ayudan." },
        { q: "¿Qué necesito tener listo?", a: "Tu logo si ya tienes uno y fotos de tu trabajo. Los textos los escribimos juntos a partir de una conversación." },
        { q: "¿El dominio y el correo quedan a mi nombre?", a: "Sí, son tuyos. Si un día quieres cambiar de proveedor, te los llevas." },
        { q: "¿Hay pagos después de la entrega?", a: "Solo si quieres el plan de cuidado, que tiene el primer mes incluido. Si necesitas más de 3 cambios en un mes, tienen un costo aparte que te digo antes de hacerlos. Aparte, el dominio se renueva una vez al año a tu nombre." },
        { q: "¿Puedo cambiar cosas yo mismo?", a: "Con la página Completa tienes un panel para cambiar fotos y precios. Con cualquiera de las dos, me escribes y lo cambio." },
        { q: "¿Me ayudas a aparecer en Google?", a: "Sí. La dejo preparada para que Google entienda de qué trata tu negocio y dónde estás. No prometo el primer lugar: eso no lo puede prometer nadie con honestidad." },
        { q: "¿Y si después necesito un sistema para mi negocio?", a: "También lo hago: inventario, pedidos, citas o clientes en un solo lugar. Mira Sistema a la medida." },
      ],
    },
    close: {
      heading: "Hablemos.",
      body: "Cuéntame qué hace tu negocio y te digo cómo sería tu página.",
      response: "Te respondo en menos de 24 horas.",
    },
  },
  en: {
    metaTitle: "A website for your business · Gabriel Porras",
    metaDescription:
      "A site in your style that Google can find and that sends customers to your WhatsApp. A fixed price before we start.",
    label: "Services · Website",
    title: "A website for your business",
    pain: "“Nobody finds me online.”",
    lead: "I build you a site in your style that Google can find and that sends customers straight to your WhatsApp.",
    reassurance: "If we go ahead with the project, the consultation comes off the price. Before we start, I give you a fixed price.",
    contrast: {
      heading: "What shows up today when someone searches for what you do?",
      body: "This is what it looks like when the answer is you.",
    },
    demo: {
      query: "bakery in Heredia",
      business: "Your business",
      tagline: "Custom cakes in Heredia",
      domain: "yourbusiness.com",
      cta: "Message us on WhatsApp",
      message: "Hi, I saw your site. Could you make a cake for Saturday?",
      found: "Shows up in searches",
      care: "Online · secure · backed up",
      result: "Custom cakes, delivered around Heredia. Message us for a quote in minutes.",
      replay: "Watch again",
    },
    get: {
      heading: "What you get",
      pillars: [
        { title: "People find you online.", body: "I set it up so Google understands what you do and where you are." },
        { title: "They message you in one tap.", body: "A button straight to your WhatsApp, with the message already written." },
        { title: "It's yours, in your name.", body: "Your domain and email in your name, in your own style." },
        { title: "I take care of everything.", body: "I write the copy, adjust anything you need for 15 days at no charge, and the first month of care is included." },
      ],
      optionalLabel: "If you want it",
      optional: [
        { title: "In two languages, at no extra cost", body: "In Spanish and English, so tourists and customers abroad find you too." },
        { title: "Help getting started on social media", body: "I help you prepare your first posts, like Alli's first reel." },
      ],
    },
    packages: {
      heading: "Choose how you want it",
      base: "Both include everything above: your style, WhatsApp, Google, your domain and email, the copy, 15 days of adjustments and the first month of care.",
      recommended: "Recommended",
      items: [
        {
          name: "Essential",
          for: "For someone starting out who needs to be found.",
          features: ["One page with everything: who you are, what you offer, how you work and how to reach you.", "I make the changes through the monthly plan."],
          message: "Hi Gabriel, I'm interested in the Essential website for my business.",
          cta: "I want Essential",
        },
        {
          name: "Complete",
          for: "For a business that already has customers and work to show.",
          lead: "Everything in Essential, plus:",
          features: ["Up to 5 pages: home, services, gallery, about and contact.", "A panel to change photos and prices yourself.", "Your Google Maps listing created and linked to your site."],
          message: "Hi Gabriel, I'm interested in the Complete website for my business.",
          cta: "I want Complete",
        },
      ],
      extrasLabel: "If you need it, add",
      extras: ["Online appointments or bookings", "A menu or catalog", "More Google reviews"],
    },
    care: {
      heading: "After launch, I take care of it",
      lead: "The first month is included. Then you decide whether to keep it for a monthly fee.",
      items: [
        { title: "Online, secure and backed up.", body: "Hosting, domain and email handled by me, with security and updates kept current." },
        { title: "If something breaks, I know first.", body: "I let you know and fix it." },
        { title: "A report every month.", body: "How many people visited, where they came from and how many messaged you." },
        { title: "Up to 3 changes a month.", body: "A text, a photo, a price or opening hours. Even with a panel, message me and I do it." },
      ],
      terms: "Cancel any time, no penalty. Your site and domain stay yours.",
    },
    proof: {
      heading: "Businesses that already have theirs",
      alli: {
        meta: "Graphic designer · Costa Rica",
        name: "Alli's portfolio",
        body: "Alli was starting her design business and had nowhere to show her work. I built her portfolio, allidisgraf.com, in her own style, and she updates it herself. With that in place she opened her social accounts, and her first reel, which we made together, reached 1,278 views.",
        link: "Visit allidisgraf.com",
        testimonial: {
          quote: "He didn't just make everything look nice; he made sure every element had a purpose and conveyed what I wanted to say. I recommend his work for his creativity, commitment and dedication.",
          author: "Alli · Graphic designer",
        },
      },
      dkolor: {
        meta: "Painting and remodeling · Jacksonville, United States",
        name: "D'Kolor Painting",
        body: "A family painting business that relied on word of mouth. Its site, in English and Spanish, shows the before and after of each job and sends estimate requests to WhatsApp with one tap.",
        link: "See the case",
      },
    },
    steps: {
      heading: "How we work",
      items: ["You tell me about your business.", "I give you a price and a date.", "I build it with you.", "I hand it over and stay with you."],
      capacity: "I take on a few projects at a time, so each one gets the time it needs.",
    },
    faq: {
      heading: "Questions",
      items: [
        { q: "How much does it cost?", a: "It depends on the package and the extras you need. Two languages cost nothing extra. In the consultation we go through it and I give you a fixed price before we start; if we go ahead, what you paid for it comes off the project. That price doesn't change unless you ask for something new." },
        { q: "How long does it take?", a: "I give you the delivery date together with the price. While I build it, I show you progress." },
        { q: "I already have Instagram. Why a website?", a: "Your social accounts are borrowed: the platform sets the rules and the reach. Your site is yours, Google finds it, and it brings your work, how to reach you and where you are together in one place. The two help each other." },
        { q: "What do I need to have ready?", a: "Your logo if you have one, and photos of your work. We write the texts together from a conversation." },
        { q: "Are the domain and email in my name?", a: "Yes, they're yours. If you ever want to change providers, you take them with you." },
        { q: "Are there payments after launch?", a: "Only if you want the care plan, whose first month is included. If you need more than 3 changes in a month, they cost extra and I tell you the price before doing them. Separately, the domain renews once a year in your name." },
        { q: "Can I change things myself?", a: "With the Complete website you get a panel to change photos and prices. With either one, message me and I change it." },
        { q: "Will you help me show up on Google?", a: "Yes. I set it up so Google understands what your business is about and where you are. I don't promise first place: nobody can honestly promise that." },
        { q: "What if I later need a system for my business?", a: "I build those too: inventory, orders, appointments or customers in one place. See A custom system." },
      ],
    },
    close: {
      heading: "Let's talk.",
      body: "Tell me what your business does and I'll tell you what your site would look like.",
      response: "I reply within 24 hours.",
    },
  },
};
