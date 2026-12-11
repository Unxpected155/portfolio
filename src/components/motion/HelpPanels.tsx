"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import type { Lang } from "@/content/types";

/**
 * The three live panels of "Cómo te ayudo": what each step looks like while it
 * happens. Illustrative, with a fictional bakery as the example business.
 * Each panel plays a short sequence of frames while `running`, holds the last
 * frame a moment and starts over. Stopped, it shows its finished frame.
 */

const FRAMES = 8;
const FRAME_MS = 750;

function useFrame(running: boolean) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setTick((t) => t + 1), FRAME_MS);
    return () => window.clearInterval(id);
  }, [running]);
  // Two extra ticks hold the finished frame before the sequence starts over.
  return running ? Math.min(tick % (FRAMES + 2), FRAMES - 1) : FRAMES - 1;
}

const COPY = {
  es: {
    client: "Repostería (ejemplo)",
    online: "en línea",
    m1: "Hola Gabriel. Tengo una repostería y llevo los pedidos en un cuaderno y en WhatsApp.",
    m2: "Se me pierden y a veces entrego tarde.",
    m3: "Cuéntame cómo es un día normal: quién te pide, cómo cobras y qué anotas.",
    today: "Pedidos de hoy",
    progress: "Avance para revisar juntos",
    orders: [
      ["Torta de chocolate", "Laura · 3:00 p. m."],
      ["Queque de zanahoria", "José · 5:30 p. m."],
      ["12 cupcakes", "Ana · mañana"],
    ],
    add: "Nuevo pedido",
    delivered: "Entregado",
    toast: "Pedido entregado. Laura recibió el aviso.",
    follow: "¿Cómo te fue la primera semana? Si algo no calza, lo ajustamos.",
  },
  en: {
    client: "Bakery (example)",
    online: "online",
    m1: "Hi Gabriel. I run a bakery and keep my orders in a notebook and on WhatsApp.",
    m2: "They get lost and sometimes I deliver late.",
    m3: "Tell me about a normal day: who orders, how you get paid and what you write down.",
    today: "Today's orders",
    progress: "A preview to review together",
    orders: [
      ["Chocolate cake", "Laura · 3:00 p.m."],
      ["Carrot cake", "José · 5:30 p.m."],
      ["12 cupcakes", "Ana · tomorrow"],
    ],
    add: "New order",
    delivered: "Delivered",
    toast: "Order delivered. Laura got the notice.",
    follow: "How did the first week go? If something doesn't fit, we adjust it.",
  },
} as const;

const show = (on: boolean) =>
  `transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
    on ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
  }`;

function Typing({ on, mine }: { on: boolean; mine?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`flex w-fit gap-1 rounded-2xl px-3 py-2.5 transition-opacity duration-300 ${
        mine ? "ml-auto bg-navy" : "bg-bg"
      } ${on ? "opacity-100" : "hidden opacity-0"}`}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={`size-1.5 animate-pulse rounded-full ${mine ? "bg-cream/70" : "bg-muted"}`}
          style={{ animationDelay: `${i * 150}ms` }}
        />
      ))}
    </div>
  );
}

/** Step 1: a client writes their problem, Gabriel asks how they work. */
export function ChatPanel({ lang, running }: { lang: Lang; running: boolean }) {
  const t = COPY[lang];
  const f = useFrame(running);
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-border px-5 py-4">
        <span className="grid size-10 place-items-center rounded-full bg-navy text-sm font-bold text-cream">R</span>
        <div>
          <p className="font-bold text-text">{t.client}</p>
          <p className="text-sm text-muted">{t.online}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2.5 bg-surface-2/40 p-5 text-[0.95rem] leading-snug">
        <Typing on={f === 0} />
        <p className={`max-w-[85%] rounded-2xl rounded-bl-sm bg-bg px-4 py-2.5 text-text ${show(f >= 1)}`}>{t.m1}</p>
        <Typing on={f === 2} />
        <p className={`max-w-[85%] rounded-2xl rounded-bl-sm bg-bg px-4 py-2.5 text-text ${show(f >= 3)}`}>{t.m2}</p>
        <Typing on={f === 4 || f === 5} mine />
        <p
          className={`ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-navy px-4 py-2.5 text-cream ${show(f >= 6)}`}
        >
          {t.m3}
        </p>
      </div>
    </div>
  );
}

/** The order list both later panels share. */
function Orders({
  lang,
  filled,
  checked,
}: {
  lang: Lang;
  /** how many rows have their real content (the rest are wireframe bars) */
  filled: number;
  /** how many rows are marked delivered */
  checked: number;
}) {
  const t = COPY[lang];
  return (
    <ul className="divide-y divide-border">
      {t.orders.map(([name, who], i) => {
        const real = i < filled;
        const done = i < checked;
        return (
          <li key={name} className="flex items-center gap-3 py-3.5">
            <span
              className={`grid size-6 flex-none place-items-center rounded-md border-[1.5px] transition-colors duration-300 ${
                done ? "border-accent bg-accent text-cream" : real ? "border-text" : "border-border"
              }`}
            >
              {done ? <Check className="size-4" aria-hidden="true" /> : null}
            </span>
            <span className="min-w-0 flex-1">
              {real ? (
                <>
                  <span className={`block font-bold ${done ? "text-muted line-through" : "text-text"}`}>{name}</span>
                  <span className="block text-sm text-muted">{done ? t.delivered : who}</span>
                </>
              ) : (
                <>
                  <span className="block h-3 w-3/4 rounded-full bg-surface-2" />
                  <span className="mt-2 block h-2.5 w-1/2 rounded-full bg-surface-2" />
                </>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** Step 2: the screen goes from wireframe to the real app, row by row. */
export function BuildPanel({ lang, running }: { lang: Lang; running: boolean }) {
  const t = COPY[lang];
  const f = useFrame(running);
  const filled = Math.max(0, Math.min(3, f - 1));
  return (
    <div className="flex h-full flex-col p-5">
      <p className="flex items-center gap-2 text-sm font-semibold text-muted">
        <span aria-hidden="true" className="size-2 rotate-45 bg-accent" />
        {t.progress}
      </p>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-2">
        <span
          className="block h-full rounded-full bg-accent transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: `${20 + (Math.min(f, 6) / 6) * 80}%` }}
        />
      </div>
      <div className="mt-5 flex-1 rounded-xl border border-border bg-bg p-4">
        <p
          className={`font-display text-xl font-semibold transition-colors duration-300 ${
            f >= 1 ? "text-text" : "text-transparent"
          }`}
        >
          <span className={f >= 1 ? "" : "rounded-full bg-surface-2"}>{t.today}</span>
        </p>
        <Orders lang={lang} filled={filled} checked={0} />
        <span
          className={`mt-3 inline-flex min-h-10 items-center rounded-lg px-4 text-sm font-bold transition-colors duration-300 ${
            f >= 5 ? "bg-navy text-cream" : "bg-surface-2 text-transparent"
          }`}
        >
          + {t.add}
        </span>
      </div>
    </div>
  );
}

/** Step 3: the app in daily use, orders checked off, and Gabriel checks in. */
export function DeliverPanel({ lang, running }: { lang: Lang; running: boolean }) {
  const t = COPY[lang];
  const f = useFrame(running);
  const checked = Math.max(0, Math.min(2, f));
  return (
    <div className="relative flex h-full flex-col p-5">
      <div className="rounded-xl border border-border bg-bg p-4">
        <p className="font-display text-xl font-semibold text-text">{t.today}</p>
        <Orders lang={lang} filled={3} checked={checked} />
      </div>
      <p
        className={`mt-4 flex items-center gap-2 rounded-lg bg-navy px-4 py-3 text-sm font-semibold text-cream ${show(
          f >= 3,
        )}`}
      >
        <Check className="size-4 flex-none text-grana-light" aria-hidden="true" />
        {t.toast}
      </p>
      <p
        className={`mt-auto ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-navy px-4 py-2.5 text-[0.95rem] leading-snug text-cream ${show(
          f >= 5,
        )}`}
      >
        {t.follow}
      </p>
    </div>
  );
}
