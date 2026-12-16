import type { Lang } from "../types";

/** Copy for the "Automatizaciones con IA" service page (offer: brand doc 94). */
export type AutomationServiceCopy = {
  metaTitle: string;
  metaDescription: string;
  label: string;
  title: string;
  pain: string;
  lead: string;
  reassurance: string;
  waMessage: string;
  demoIntro: { heading: string; body: string };
  /** A day with the assistant: messages answered, then the tasks that happen on their own. Illustrative. */
  demo: {
    business: string;
    status: string;
    chat: { from: "client" | "bot"; text: string }[];
    handoff: string;
    tasks: { time: string; text: string }[];
    tasksTitle: string;
    replay: string;
  };
  packages: {
    heading: string;
    items: { name: string; pain: string; features: string[]; message: string; cta: string }[];
    both: string;
  };
  costs: { heading: string; body: string; items: string[] };
  steps: { heading: string; items: string[]; body: string };
  proof: { heading: string; meta: string; award: string; name: string; body: string; link: string };
  care: { heading: string; lead: string; items: { title: string; body: string }[]; terms: string };
  faq: { heading: string; items: { q: string; a: string }[] };
  close: { heading: string; body: string; response: string };
};

export const automationService: Record<Lang, AutomationServiceCopy> = {
  es: {
    metaTitle: "Automatizaciones con IA para negocios en Costa Rica",
    metaDescription:
      "Un asistente que responde por WhatsApp y tareas que se hacen solas: recordatorios, pedidos, avisos y resúmenes. Costos claros desde el inicio.",
    label: "Servicios · Automatizaciones con IA",
    title: "Automatizaciones con IA para tu negocio",
    pain: "«Pierdo horas en tareas que se repiten.»",
    lead: "Un asistente contesta las preguntas de siempre y las tareas del día se hacen solas. Tú te quedas con lo que necesita una persona.",
    reassurance: "La consulta tiene un costo y se descuenta del proyecto si seguimos. Antes de empezar te digo el precio y cuánto cuesta usarla cada mes.",
    waMessage: "Hola Gabriel, me interesa automatizar tareas de mi negocio.",
    demoIntro: {
      heading: "Un día con tu asistente",
      body: "Así se ve mientras tú estás trabajando.",
    },
    demo: {
      business: "Tu negocio",
      status: "Asistente activo",
      chat: [
        { from: "client", text: "Hola, ¿a qué hora abren mañana?" },
        { from: "bot", text: "¡Hola! Mañana abrimos de 8 a. m. a 6 p. m. ¿Te ayudo con algo más?" },
        { from: "client", text: "¿Me agendan una cita para el jueves en la tarde?" },
        { from: "bot", text: "Listo: jueves a las 3 p. m. Te mando un recordatorio el miércoles." },
        { from: "client", text: "¿Hacen trabajos a domicilio en Cartago?" },
      ],
      handoff: "Esta la responde una persona: te paso con el equipo.",
      tasksTitle: "Mientras tanto, solo",
      tasks: [
        { time: "8:00", text: "Recordatorios de las citas de hoy enviados" },
        { time: "11:20", text: "Pedido nuevo guardado en tu hoja" },
        { time: "15:05", text: "Aviso de pago enviado a 2 clientes" },
        { time: "18:00", text: "Resumen del día en tu WhatsApp" },
      ],
      replay: "Ver de nuevo",
    },
    packages: {
      heading: "Dos formas de empezar",
      items: [
        {
          name: "Respuestas automáticas",
          pain: "«Paso el día contestando lo mismo por WhatsApp.»",
          features: [
            "Responde las preguntas de siempre: horario, precios, ubicación y cómo pedir.",
            "Puede agendar citas y tomar pedidos sencillos.",
            "Si la pregunta necesita una persona, te pasa la conversación.",
          ],
          message: "Hola Gabriel, me interesan las respuestas automáticas para mi negocio.",
          cta: "Quiero respuestas automáticas",
        },
        {
          name: "Tareas que se hacen solas",
          pain: "«Pierdo horas en cosas que se repiten.»",
          features: [
            "Recordatorios de citas para tus clientes.",
            "Pedidos que se guardan solos en una hoja.",
            "Avisos de pago y un resumen del día o de la semana.",
          ],
          message: "Hola Gabriel, me interesa que algunas tareas de mi negocio se hagan solas.",
          cta: "Quiero tareas automáticas",
        },
      ],
      both: "¿Las dos? Se pueden combinar, y empiezan a trabajar juntas.",
    },
    costs: {
      heading: "Lo que cuesta usarla, dicho desde el inicio",
      body: "Además de mi trabajo, hay un costo pequeño por uso que pagas directo al proveedor. Te lo explico antes de empezar para que no aparezca como sorpresa.",
      items: [
        "WhatsApp para empresas cobra por conversación.",
        "El servicio de inteligencia artificial cobra por lo que se usa.",
        "Te digo cuánto esperar al mes según tus mensajes.",
      ],
    },
    steps: {
      heading: "Así trabajamos",
      items: ["Me cuentas qué se repite.", "Te digo qué automatizar y cuánto cuesta.", "La probamos juntos.", "La activo y la cuido."],
      body: "Antes de activarla, la probamos con tus preguntas reales para que responda como tú lo harías.",
    },
    proof: {
      heading: "La IA ya trabajando en algo real",
      meta: "Proyecto en equipo de 3 · 2025",
      award: "3.er lugar · ExpoCenfo 2025",
      name: "MediAmigo, recordatorios para adultos mayores",
      body: "Un familiar escribe como habla («mi abuela toma aspirina a las 6 p. m.») y la IA lo convierte en un recordatorio que un dispositivo dice en voz alta a la hora indicada. Si hay una emergencia, avisa al cuidador por mensaje. Colaboré en la integración con OpenAI, Twilio y el dispositivo.",
      link: "Ver el proyecto",
    },
    care: {
      heading: "Después de activarla, yo me encargo",
      lead: "Decides si la mantienes con una cuota mensual.",
      items: [
        { title: "Funcionando todos los días.", body: "Reviso que responda y que las tareas se cumplan." },
        { title: "Si algo falla, me entero yo primero.", body: "Te aviso y lo resuelvo." },
        { title: "Un reporte cada mes.", body: "Cuántas preguntas respondió y cuántas tareas hizo." },
        { title: "Ajustes cuando cambian las reglas.", body: "Si WhatsApp o la IA cambian, la adapto, y mejoro respuestas que hagan falta." },
      ],
      terms: "Cancelas cuando quieras, sin multa. Las cuentas y los datos siguen siendo tuyos.",
    },
    faq: {
      heading: "Preguntas frecuentes",
      items: [
        { q: "¿Cuánto cuesta?", a: "Depende de qué quieras automatizar. En la consulta lo vemos y te doy un precio cerrado; si seguimos, lo que pagaste por la consulta se descuenta. Aparte, te digo cuánto cuesta usarla cada mes." },
        { q: "¿Y si la IA responde algo mal?", a: "La entreno con la información de tu negocio y la probamos juntos antes de activarla. Cuando no sabe algo, no inventa: te pasa la conversación." },
        { q: "¿Mis clientes van a saber que es un asistente?", a: "Sí, y es lo correcto. Se presenta como el asistente de tu negocio, y si alguien pide hablar con una persona, te pasa la conversación." },
        { q: "¿Uso mi mismo número de WhatsApp?", a: "Puede ser tu número de negocio en WhatsApp para empresas. Te explico las opciones y lo configuramos juntos." },
        { q: "¿Necesito saber de tecnología?", a: "No. Te la entrego funcionando y te enseño lo poco que necesitas saber." },
        { q: "¿Funciona con lo que ya uso?", a: "Muchas veces sí: hojas de cálculo, calendarios, correo o tu sistema. En la consulta revisamos qué usas." },
        { q: "¿Qué pasa con los datos de mis clientes?", a: "Se usan solo para responder y hacer las tareas. Las cuentas quedan a tu nombre." },
        { q: "¿Y si después necesito un sistema completo?", a: "También lo hago, y las automatizaciones se conectan a él. Mira Sistema a la medida." },
      ],
    },
    close: {
      heading: "Hablemos.",
      body: "Cuéntame qué haces todos los días que te gustaría que se hiciera solo.",
      response: "Te respondo en menos de 24 horas.",
    },
  },
  en: {
    metaTitle: "AI automations for businesses in Costa Rica",
    metaDescription:
      "An assistant that answers on WhatsApp and tasks that run on their own: reminders, orders, notices and summaries. Clear costs from the start.",
    label: "Services · AI automations",
    title: "AI automations for your business",
    pain: "«I lose hours on tasks that repeat.»",
    lead: "An assistant answers the usual questions and the day's tasks run on their own. You keep what needs a person.",
    reassurance: "The consultation is paid and comes off the project if we go ahead. Before we start, I tell you the price and what it costs to run each month.",
    waMessage: "Hi Gabriel, I'm interested in automating tasks in my business.",
    demoIntro: {
      heading: "A day with your assistant",
      body: "This is what it looks like while you're working.",
    },
    demo: {
      business: "Your business",
      status: "Assistant on",
      chat: [
        { from: "client", text: "Hi, what time do you open tomorrow?" },
        { from: "bot", text: "Hi! Tomorrow we're open 8 a.m. to 6 p.m. Anything else I can help with?" },
        { from: "client", text: "Can you book me for Thursday afternoon?" },
        { from: "bot", text: "Done: Thursday at 3 p.m. I'll send you a reminder on Wednesday." },
        { from: "client", text: "Do you do house calls in Cartago?" },
      ],
      handoff: "This one needs a person: passing you to the team.",
      tasksTitle: "Meanwhile, on its own",
      tasks: [
        { time: "8:00", text: "Reminders for today's appointments sent" },
        { time: "11:20", text: "New order saved to your sheet" },
        { time: "15:05", text: "Payment notice sent to 2 customers" },
        { time: "18:00", text: "Day summary in your WhatsApp" },
      ],
      replay: "Watch again",
    },
    packages: {
      heading: "Two ways to start",
      items: [
        {
          name: "Automatic replies",
          pain: "«I spend the day answering the same thing on WhatsApp.»",
          features: [
            "Answers the usual questions: hours, prices, location and how to order.",
            "Can book appointments and take simple orders.",
            "If a question needs a person, it hands you the conversation.",
          ],
          message: "Hi Gabriel, I'm interested in automatic replies for my business.",
          cta: "I want automatic replies",
        },
        {
          name: "Tasks that run themselves",
          pain: "«I lose hours on things that repeat.»",
          features: [
            "Appointment reminders for your customers.",
            "Orders saved to a sheet on their own.",
            "Payment notices and a daily or weekly summary.",
          ],
          message: "Hi Gabriel, I'm interested in having some tasks in my business run on their own.",
          cta: "I want automatic tasks",
        },
      ],
      both: "Both? They can be combined and work together.",
    },
    costs: {
      heading: "What it costs to run, said up front",
      body: "Besides my work, there's a small usage cost you pay straight to the provider. I explain it before we start so it never shows up as a surprise.",
      items: [
        "WhatsApp for business charges per conversation.",
        "The AI service charges for what's used.",
        "I tell you what to expect each month based on your messages.",
      ],
    },
    steps: {
      heading: "How we work",
      items: ["You tell me what repeats.", "I tell you what to automate and what it costs.", "We test it together.", "I switch it on and look after it."],
      body: "Before switching it on, we test it with your real questions so it answers the way you would.",
    },
    proof: {
      heading: "AI already at work on something real",
      meta: "Team of 3 · 2025",
      award: "3rd place · ExpoCenfo 2025",
      name: "MediAmigo, reminders for older adults",
      body: "A family member writes the way they talk («grandma takes aspirin at 6 p.m.») and the AI turns it into a reminder that a device reads aloud at the right time. In an emergency, it messages the caregiver. I helped build the OpenAI, Twilio and device integration.",
      link: "See the project",
    },
    care: {
      heading: "After launch, I take care of it",
      lead: "You decide whether to keep it for a monthly fee.",
      items: [
        { title: "Working every day.", body: "I check that it answers and that the tasks get done." },
        { title: "If something breaks, I know first.", body: "I let you know and fix it." },
        { title: "A report every month.", body: "How many questions it answered and how many tasks it did." },
        { title: "Adjustments when the rules change.", body: "If WhatsApp or the AI changes, I adapt it, and I improve answers where needed." },
      ],
      terms: "Cancel any time, no penalty. The accounts and the data stay yours.",
    },
    faq: {
      heading: "Questions",
      items: [
        { q: "How much does it cost?", a: "It depends on what you want to automate. In the consultation we go through it and I give you a fixed price; if we go ahead, what you paid for it comes off the project. Separately, I tell you what it costs to run each month." },
        { q: "What if the AI answers something wrong?", a: "I train it on your business information and we test it together before switching it on. When it doesn't know something, it doesn't make things up: it hands you the conversation." },
        { q: "Will my customers know it's an assistant?", a: "Yes, and that's the right way. It introduces itself as your business's assistant, and if someone asks for a person, it hands you the conversation." },
        { q: "Do I keep my WhatsApp number?", a: "It can be your business number on WhatsApp for business. I explain the options and we set it up together." },
        { q: "Do I need to know about technology?", a: "No. I hand it over working and teach you the little you need to know." },
        { q: "Does it work with what I already use?", a: "Often, yes: spreadsheets, calendars, email or your system. In the consultation we look at what you use." },
        { q: "What happens to my customers' data?", a: "It's used only to answer and do the tasks. The accounts stay in your name." },
        { q: "What if I later need a full system?", a: "I build those too, and the automations connect to it. See A custom system." },
      ],
    },
    close: {
      heading: "Let's talk.",
      body: "Tell me what you do every day that you'd like to happen on its own.",
      response: "I reply within 24 hours.",
    },
  },
};
