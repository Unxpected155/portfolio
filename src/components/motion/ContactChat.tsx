"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { CheckCheck } from "lucide-react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Magnetic } from "@/components/motion/Magnetic";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { ContactCopy, Lang } from "@/content/types";
import { site, whatsappHref } from "@/lib/site";

/**
 * Conversemos as the conversation itself. The FAQ is no longer a list beside a
 * chat preview: the visitor's first message, Gabriel's reply, then each question
 * and its answer arrive as chat bubbles while the section holds still (pinned)
 * and the visitor scrolls. Gabriel's replies are preceded by "escribiendo…".
 * The last step is the WhatsApp button, in the chat's composer bar: the natural
 * next message. Messages pile up from the bottom like a real chat. Without
 * motion (or before the script) the whole conversation shows.
 */

const RM = "(prefers-reduced-motion: reduce)";
const subRM = (cb: () => void) => {
  const mq = window.matchMedia(RM);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const COPY = {
  es: {
    status: "Te responde en menos de 24 horas",
    typing: "escribiendo…",
    reply: "¡Hola! Gracias por escribir. Cuéntame un poco de tu negocio y qué te está quitando tiempo.",
    composer: "Tu turno",
  },
  en: {
    status: "Replies within 24 hours",
    typing: "typing…",
    reply: "Hi! Thanks for writing. Tell me a bit about your business and what's taking up your time.",
    composer: "Your turn",
  },
} as const;

type Msg = { from: "you" | "me"; text: string };

export function ContactChat({ lang, contact }: { lang: Lang; contact: ContactCopy }) {
  const t = COPY[lang];
  const messages = useMemo<Msg[]>(
    () => [
      { from: "you", text: site.whatsapp.message[lang] },
      { from: "me", text: t.reply },
      ...contact.faq.flatMap((f): Msg[] => [
        { from: "you", text: f.q },
        { from: "me", text: f.a },
      ]),
    ],
    [lang, t.reply, contact.faq],
  );
  // steps: each message, then the composer with the button
  const steps = messages.length + 1;
  const reduced = useSyncExternalStore(subRM, () => window.matchMedia(RM).matches, () => true);

  const stage = useRef<HTMLDivElement>(null);
  const [target, setTarget] = useState(steps);
  const [shown, setShown] = useState(steps);
  // Gabriel is "typing" while his next reply is on its way.
  // far behind (a fast scroll): catch up quickly, without the typing pause
  const far = target - shown > 2;
  const typing = !far && shown < target && messages[shown]?.from === "me";

  // Scroll sets the target; the conversation walks toward it one message at a
  // time, with "escribiendo…" before each of Gabriel's replies.
  useEffect(() => {
    if (shown === target) return;
    const back = shown > target;
    const wait = back ? 90 : far ? 110 : messages[shown]?.from === "me" ? 750 : 220;
    const id = window.setTimeout(() => setShown((n) => n + (back ? -1 : 1)), wait);
    return () => window.clearTimeout(id);
  }, [shown, target, far, messages]);

  useGSAP(
    () => {
      if (reduced || !stage.current) return;
      // the visitor's first message is already there when the chat arrives
      setTarget(1);
      setShown(1);
      const st = ScrollTrigger.create({
        trigger: stage.current,
        start: "top top",
        // phones: a shorter hold, so the WhatsApp button is fewer swipes away
        end: () => `+=${window.innerHeight * (window.matchMedia("(max-width: 767px)").matches ? 1.1 : 1.9)}`,
        pin: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          // a short lead-in before the first message, and the button a bit before the end
          const p = Math.min(1, Math.max(0, (self.progress - 0.06) / 0.86));
          setTarget(Math.min(steps, Math.max(1, Math.ceil(p * steps))));
        },
      });
      return () => st.kill();
    },
    { dependencies: [reduced, steps] },
  );

  const wa = whatsappHref(lang);
  const composerOn = shown >= steps;

  return (
    <div ref={stage} className="cc-stage">
      <div className="cc-window" role="group" aria-label={lang === "es" ? "Conversación de ejemplo" : "Example conversation"}>
        <div className="flex items-center gap-3 border-b border-border bg-surface-2 px-5 py-3.5 text-text">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, already sized */}
          <img
            src="/images/gabriel/retrato-sm.webp"
            alt=""
            width={40}
            height={40}
            loading="lazy"
            className="size-10 rounded-full object-cover object-[50%_25%]"
          />
          <div>
            <p className="font-bold">Gabriel Porras</p>
            <p className="text-sm text-muted" aria-live="off">
              {typing ? t.typing : t.status}
            </p>
          </div>
        </div>

        <ol className="cc-thread">
          {messages.map((m, i) => (
            <li key={i} className="cc-msg" data-from={m.from} data-on={i < shown ? "" : undefined}>
              <p>
                {m.text}
                {m.from === "you" ? (
                  <span className="mt-1 flex justify-end">
                    <CheckCheck className="size-4 text-grana-light" aria-hidden="true" />
                  </span>
                ) : null}
              </p>
            </li>
          ))}
          <li className="cc-msg cc-typing" data-from="me" data-on={typing ? "" : undefined} aria-hidden="true">
            <p>
              <span />
              <span />
              <span />
            </p>
          </li>
        </ol>

        <div className="cc-composer" data-on={composerOn ? "" : undefined}>
          <p className="text-sm font-semibold text-muted">{t.composer}</p>
          <Magnetic strength={0.18}>
            <Button href={wa} external={wa.startsWith("http")} dataPrimaryCta>
              <WhatsAppIcon className="size-5" />
              {contact.cta}
            </Button>
          </Magnetic>
          <p className="text-sm text-muted">{contact.response}</p>
        </div>
      </div>
    </div>
  );
}
