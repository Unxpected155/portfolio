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
  get: { heading: string; items: { title: string; body: string }[]; optionalLabel: string; optional: { title: string; body: string }[] };
  proof: {
    heading: string;
    alli: { meta: string; name: string; body: string; link: string };
    dkolor: { meta: string; name: string; body: string; link: string };
  };
  steps: { heading: string; items: { title: string; body: string }[]; capacity: string };
  faq: { heading: string; items: { q: string; a: string }[] };
  close: { heading: string; body: string; response: string };
};

export const webService: Record<Lang, WebServiceCopy> = {
  es: {
    metaTitle: "Página web para tu negocio en Costa Rica · Gabriel Porras",
    metaDescription:
      "Te hago una página con tu estilo, que Google encuentra y que lleva a tus clientes a tu WhatsApp. Precio cerrado antes de empezar. Primera conversación gratis.",
    label: "Servicios · Página web",
    title: "Página web para tu negocio",
    pain: "«Nadie me encuentra en internet.»",
    lead: "Te hago una página con tu estilo, que Google encuentra y que lleva a tus clientes directo a tu WhatsApp.",
    reassurance: "La primera conversación es gratis y sin compromiso. Antes de empezar te doy un precio cerrado.",
    contrast: {
      heading: "¿Qué aparece hoy cuando alguien busca lo que haces?",
      body: "Si la respuesta es nada, o el negocio de otro, ese cliente ya se fue. Una página propia hace que te encuentren a ti, vean tu trabajo y te escriban en un toque.",
    },
    get: {
      heading: "Lo que recibes",
      items: [
        { title: "Tu estilo, no una plantilla.", body: "Diseñada para tu negocio y pensada primero para el celular." },
        { title: "Te escriben en un toque.", body: "Un botón directo a tu WhatsApp, con el mensaje ya escrito." },
        { title: "Google te encuentra.", body: "La dejo preparada para que Google entienda qué haces y dónde estás." },
        { title: "Tu nombre en internet.", body: "Tu dominio (tunegocio.com) y un correo con ese dominio, a tu nombre." },
        { title: "Los textos, escritos por mí.", body: "Si no los tienes, no importa: me cuentas tu negocio en una conversación y yo los escribo." },
        { title: "15 días de ajustes sin costo.", body: "Si después de la entrega algo no funciona como esperabas, lo ajustamos sin cobrarte." },
        { title: "Primer mes de cuidado incluido.", body: "Tu página en línea, segura, con respaldos y cambios pequeños. Luego decides si lo mantienes." },
      ],
      optionalLabel: "Si lo quieres",
      optional: [
        { title: "Panel para cambiarla tú", body: "Cambias textos y fotos sin depender de nadie." },
        { title: "En dos idiomas, sin costo extra", body: "En español e inglés, para que también te encuentren turistas y clientes de afuera." },
        { title: "Ayuda para empezar en redes", body: "Te ayudo a preparar tus primeras publicaciones, como el primer reel de Alli." },
      ],
    },
    proof: {
      heading: "Negocios que ya tienen la suya",
      alli: {
        meta: "Diseñadora gráfica · Costa Rica",
        name: "El portafolio de Alli",
        body: "Alli empezaba su emprendimiento de diseño y no tenía dónde mostrar su trabajo. Le hice su portafolio, allidisgraf.com, con su estilo, y ella misma lo actualiza. Con esa base abrió sus redes, y su primer reel, que preparamos juntos, llegó a 1,278 vistas.",
        link: "Ver allidisgraf.com",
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
      items: [
        { title: "Me cuentas tu negocio.", body: "Qué haces, a quién le vendes y qué quieres que haga tu cliente al ver tu página." },
        { title: "Te doy precio y fecha.", body: "Un precio cerrado y una fecha de entrega, antes de empezar." },
        { title: "La construyo contigo.", body: "Te muestro avances y la ajustamos juntos." },
        { title: "Te la entrego y te acompaño.", body: "Te enseño a usarla y sigo disponible." },
      ],
      capacity: "Tomo pocos proyectos a la vez para dedicarle a cada uno el tiempo que necesita.",
    },
    faq: {
      heading: "Preguntas frecuentes",
      items: [
        { q: "¿Cuánto cuesta?", a: "Depende de lo que necesites: cuántas secciones lleva, si quieres un panel para cambiarla tú y si hay que preparar textos o fotos. Tenerla en dos idiomas no cuesta más. En la primera conversación, que es gratis, lo vemos y te doy un precio cerrado antes de empezar. Ese precio no cambia, a menos que tú pidas algo nuevo." },
        { q: "¿Cuánto tarda?", a: "Te doy la fecha de entrega junto con el precio. Mientras la construyo, te muestro avances." },
        { q: "Ya tengo Instagram, ¿para qué una página?", a: "Tus redes son prestadas: las reglas y el alcance los decide la plataforma. Tu página es tuya, Google la encuentra y reúne en un solo lugar tu trabajo, cómo contactarte y dónde estás. Las dos se ayudan." },
        { q: "¿Qué necesito tener listo?", a: "Tu logo si ya tienes uno y fotos de tu trabajo. Los textos los escribimos juntos a partir de una conversación." },
        { q: "¿El dominio y el correo quedan a mi nombre?", a: "Sí, son tuyos. Si un día quieres cambiar de proveedor, te los llevas." },
        { q: "¿Hay pagos después de la entrega?", a: "El primer mes del plan de cuidado va incluido. Después decides si lo mantienes: por una cuota mensual me encargo de que tu página siga en línea, segura y al día, con respaldos y hasta 3 cambios pequeños al mes (un texto, una foto, un precio o un horario). Si necesitas más cambios ese mes, tienen un costo aparte que te digo antes de hacerlos. Puedes cancelarlo cuando quieras, sin multa, y tu página y tu dominio siguen siendo tuyos. Aparte, el dominio se renueva una vez al año a tu nombre." },
        { q: "¿Puedo cambiar cosas yo mismo?", a: "Si eliges el panel, sí. Si no, me escribes y lo cambio." },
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
      "A site in your style that Google can find and that sends customers to your WhatsApp. A fixed price before we start. The first conversation is free.",
    label: "Services · Website",
    title: "A website for your business",
    pain: "“Nobody finds me online.”",
    lead: "I build you a site in your style that Google can find and that sends customers straight to your WhatsApp.",
    reassurance: "The first conversation is free, with no commitment. Before we start, I give you a fixed price.",
    contrast: {
      heading: "What shows up today when someone searches for what you do?",
      body: "If the answer is nothing, or someone else's business, that customer is already gone. A site of your own means they find you, see your work and message you in one tap.",
    },
    get: {
      heading: "What you get",
      items: [
        { title: "Your style, not a template.", body: "Designed for your business, phone first." },
        { title: "They message you in one tap.", body: "A button straight to your WhatsApp, with the message already written." },
        { title: "Google can find you.", body: "I set it up so Google understands what you do and where you are." },
        { title: "Your name online.", body: "Your domain (yourbusiness.com) and an email on it, in your name." },
        { title: "I write the copy.", body: "No texts yet? No problem: you tell me about your business in one conversation and I write them." },
        { title: "15 days of free adjustments.", body: "If something doesn't work the way you expected after launch, we fix it at no charge." },
        { title: "First month of care included.", body: "Your site online, secure, backed up, with small changes. Then you decide whether to keep it." },
      ],
      optionalLabel: "If you want it",
      optional: [
        { title: "A panel to edit it yourself", body: "Change texts and photos without depending on anyone." },
        { title: "In two languages, at no extra cost", body: "In Spanish and English, so tourists and customers abroad find you too." },
        { title: "Help getting started on social media", body: "I help you prepare your first posts, like Alli's first reel." },
      ],
    },
    proof: {
      heading: "Businesses that already have theirs",
      alli: {
        meta: "Graphic designer · Costa Rica",
        name: "Alli's portfolio",
        body: "Alli was starting her design business and had nowhere to show her work. I built her portfolio, allidisgraf.com, in her own style, and she updates it herself. With that in place she opened her social accounts, and her first reel, which we made together, reached 1,278 views.",
        link: "Visit allidisgraf.com",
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
      items: [
        { title: "You tell me about your business.", body: "What you do, who you sell to and what you want customers to do when they see your site." },
        { title: "I give you a price and a date.", body: "A fixed price and a delivery date, before we start." },
        { title: "I build it with you.", body: "I show you progress and we adjust it together." },
        { title: "I hand it over and stay with you.", body: "I teach you how to use it and stay available." },
      ],
      capacity: "I take on a few projects at a time, so each one gets the time it needs.",
    },
    faq: {
      heading: "Questions",
      items: [
        { q: "How much does it cost?", a: "It depends on what you need: how many sections, whether you want a panel to edit it yourself, and whether texts or photos need preparing. Two languages cost nothing extra. In the first conversation, which is free, we go through it and I give you a fixed price before we start. That price doesn't change unless you ask for something new." },
        { q: "How long does it take?", a: "I give you the delivery date together with the price. While I build it, I show you progress." },
        { q: "I already have Instagram. Why a website?", a: "Your social accounts are borrowed: the platform sets the rules and the reach. Your site is yours, Google finds it, and it brings your work, how to reach you and where you are together in one place. The two help each other." },
        { q: "What do I need to have ready?", a: "Your logo if you have one, and photos of your work. We write the texts together from a conversation." },
        { q: "Are the domain and email in my name?", a: "Yes, they're yours. If you ever want to change providers, you take them with you." },
        { q: "Are there payments after launch?", a: "The first month of the care plan is included. Then you decide whether to keep it: for a monthly fee I keep your site online, secure and up to date, with backups and up to 3 small changes a month (a text, a photo, a price or opening hours). If you need more changes that month, they cost extra and I tell you the price before doing them. You can cancel any time with no penalty, and your site and domain stay yours. Separately, the domain renews once a year in your name." },
        { q: "Can I change things myself?", a: "If you choose the panel, yes. If not, message me and I change it." },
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
