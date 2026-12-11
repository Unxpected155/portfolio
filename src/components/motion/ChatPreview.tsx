"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CheckCheck } from "lucide-react";
import type { Lang } from "@/content/types";
import { site } from "@/lib/site";

/**
 * Conversemos: what happens when you press the button, shown before you press
 * it. The prefilled message types itself, is sent, and Gabriel's reply comes
 * in. It plays once each time it comes on screen. Reduced motion shows the
 * finished conversation.
 */

const RM = "(prefers-reduced-motion: reduce)";
const subRM = (cb: () => void) => {
  const mq = window.matchMedia(RM);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const COPY = {
  es: {
    name: "Gabriel Porras",
    status: "Te responde en menos de 24 horas",
    reply: "¡Hola! Gracias por escribir. Cuéntame un poco de tu negocio y qué te está quitando tiempo.",
    typing: "escribiendo…",
    label: "Así se ve la conversación al tocar el botón",
  },
  en: {
    name: "Gabriel Porras",
    status: "Replies within 24 hours",
    reply: "Hi! Thanks for writing. Tell me a bit about your business and what's taking up your time.",
    typing: "typing…",
    label: "What the conversation looks like when you press the button",
  },
} as const;

export function ChatPreview({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const msg = site.whatsapp.message[lang];
  const reduced = useSyncExternalStore(subRM, () => window.matchMedia(RM).matches, () => false);
  const box = useRef<HTMLDivElement>(null);
  // 0..msg.length: characters typed; then phases: sent, typing reply, reply.
  const [typed, setTyped] = useState(msg.length);
  const [phase, setPhase] = useState(3);

  useEffect(() => {
    if (reduced || !box.current) return;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        timers.splice(0).forEach((id) => window.clearTimeout(id));
        if (!e.isIntersecting) return;
        setTyped(0);
        setPhase(0);
        let at = 500;
        for (let i = 1; i <= msg.length; i++) {
          at += 28 + (msg[i - 1] === " " ? 30 : 0);
          timers.push(window.setTimeout(() => setTyped(i), at));
        }
        timers.push(window.setTimeout(() => setPhase(1), (at += 350)));
        timers.push(window.setTimeout(() => setPhase(2), (at += 700)));
        timers.push(window.setTimeout(() => setPhase(3), (at += 1600)));
      },
      { threshold: 0.6 },
    );
    io.observe(box.current);
    return () => {
      io.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [reduced, msg]);

  const sent = phase >= 1;
  return (
    <div
      ref={box}
      role="img"
      aria-label={`${t.label}: «${msg}» — «${t.reply}»`}
      className="overflow-hidden rounded-2xl bg-cream text-navy shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)]"
    >
      <div className="flex items-center gap-3 bg-sand px-5 py-3.5">
        <span className="grid size-10 place-items-center rounded-full bg-navy text-sm font-bold text-cream">GP</span>
        <div>
          <p className="font-bold">{t.name}</p>
          <p className="text-sm text-navy/70">{phase === 2 ? t.typing : t.status}</p>
        </div>
      </div>
      <div className="flex min-h-[15rem] flex-col justify-end gap-2.5 p-5 text-[0.95rem] leading-snug">
        <p
          className={`ml-auto max-w-[85%] rounded-2xl rounded-br-sm px-4 py-2.5 transition-colors duration-300 ${
            sent ? "bg-navy text-cream" : "border border-navy/20 bg-cream text-navy"
          } ${typed === 0 && !sent ? "invisible" : ""}`}
        >
          {msg.slice(0, typed)}
          {!sent && typed < msg.length ? <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 animate-pulse bg-navy" /> : null}
          {sent ? (
            <span className="mt-1 flex justify-end">
              <CheckCheck className="size-4 text-grana-light" aria-hidden="true" />
            </span>
          ) : null}
        </p>
        <p
          className={`max-w-[85%] rounded-2xl rounded-bl-sm bg-sand px-4 py-2.5 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            phase >= 3 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
        >
          {t.reply}
        </p>
      </div>
    </div>
  );
}
