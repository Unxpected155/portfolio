import type { Lang } from "./types";

type Meta = { title: string; description: string };

/** Search titles (≤ 60 characters) and descriptions (≤ 160) for the case pages, by slug. */
export const caseMeta: Record<string, Record<Lang, Meta>> = {
  dkolor: {
    es: {
      title: "D'Kolor · Sitio bilingüe para una empresa de pintura",
      description:
        "Sitio en inglés y español para una empresa familiar de pintura en Jacksonville: antes y después de cada trabajo y presupuesto por WhatsApp.",
    },
    en: {
      title: "D'Kolor · Bilingual site for a painting company",
      description:
        "A site in English and Spanish for a family painting company in Jacksonville: before and after photos of every job and quotes on WhatsApp.",
    },
  },
  finanzas: {
    es: {
      title: "App de finanzas del hogar · Gabriel Porras",
      description:
        "Gastos y presupuesto de una casa en un solo lugar, desde el celular y sin contraseñas. Datos aislados y revisión de seguridad en cada cambio.",
    },
    en: {
      title: "Household finance app · Gabriel Porras",
      description:
        "A household's spending and budget in one place, on the phone and without passwords. Isolated data and a security check on every change.",
    },
  },
  mediamigo: {
    es: {
      title: "MediAmigo · Recordatorios de medicinas con IA",
      description:
        "Recordatorios de medicación para adultos mayores con OpenAI, Twilio y un ESP32 que los lee en voz alta. Proyecto en equipo, 3.er lugar en ExpoCenfo 2025.",
    },
    en: {
      title: "MediAmigo · AI medication reminders",
      description:
        "Medication reminders for older adults with OpenAI, Twilio and an ESP32 that reads them aloud. Team project, 3rd place at ExpoCenfo 2025.",
    },
  },
  quitsmoke: {
    es: {
      title: "QuitSmoke · App conectada para dejar de fumar",
      description:
        "App web conectada a un wearable para acompañar a quien quiere dejar de fumar. Proyecto en equipo de 5: backend, seguridad con JWT y código del Arduino.",
    },
    en: {
      title: "QuitSmoke · A connected app to quit smoking",
      description:
        "A web app paired with a wearable to help people quit smoking. Team project of 5: backend, JWT security and the Arduino code.",
    },
  },
};

export const historiaMeta: Record<Lang, Meta> = {
  es: {
    title: "Mi historia · Gabriel Porras",
    description:
      "Cómo llegué a hacer páginas web y sistemas para negocios: empecé resolviendo mis propias finanzas y hoy lo hago para otros.",
  },
  en: {
    title: "My story · Gabriel Porras",
    description:
      "How I came to build websites and systems for businesses: I started by solving my own finances, and now I do it for others.",
  },
};
