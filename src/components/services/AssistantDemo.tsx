"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { Check, RotateCcw, Sparkles, UserRound } from "lucide-react";
import { useMotionPaused } from "@/lib/motionPause";
import { cn } from "@/lib/cn";
import type { AutomationServiceCopy } from "@/content/services/automatizaciones";

type Demo = AutomationServiceCopy["demo"];

const sub = (q: string) => (cb: () => void) => {
  const mq = window.matchMedia(q);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useMedia = (q: string) =>
  useSyncExternalStore(sub(q), () => window.matchMedia(q).matches, () => false);

/**
 * "Un día con tu asistente": on the left a WhatsApp chat where a customer
 * asks and the assistant answers (with a short typing beat), books a slot,
 * and hands a question it shouldn't answer to a person. On the right the
 * day's tasks tick off on their own. Plays once in view; "Ver de nuevo"
 * replays. Reduced motion and the pause switch show the finished day.
 * Illustrative business.
 */
export function AssistantDemo({ d }: { d: Demo }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const paused = useMotionPaused();
  const still = reduced || paused;
  const [run, setRun] = useState(0);
  const [started, setStarted] = useState(false);
  // shown: chat bubbles visible; typing: the bot is typing; handoff, tasks done
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  const [handoff, setHandoff] = useState(false);
  const [tasks, setTasks] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started || still) return;
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    at(0, () => {
      setShown(0);
      setTyping(false);
      setHandoff(false);
      setTasks(0);
    });
    let t = 500;
    d.chat.forEach((m, i) => {
      if (m.from === "bot") {
        at(t, () => setTyping(true));
        t += 900;
      }
      at(t, () => {
        setTyping(false);
        setShown(i + 1);
      });
      t += m.from === "bot" ? 1300 : 900;
    });
    at(t + 200, () => setHandoff(true));
    // the tasks tick off alongside the chat
    d.tasks.forEach((_, i) => at(1200 + i * 1500, () => setTasks(i + 1)));
    return () => timers.forEach(clearTimeout);
  }, [started, still, run, d.chat, d.tasks]);

  const nShown = still ? d.chat.length : shown;
  const nTasks = still ? d.tasks.length : tasks;
  const showHandoff = still || handoff;

  return (
    <div ref={ref} className="ad">
      <div className="ad-grid" aria-hidden="true">
        <div className="ad-phone">
          <div className="ad-head">
            <span className="ad-avatar">
              <Sparkles className="size-4" />
            </span>
            <span>
              <span className="block font-semibold">{d.business}</span>
              <span className="ad-status">{d.status}</span>
            </span>
          </div>
          <div className="ad-chat">
            {d.chat.map((m, i) => (
              <p key={m.text} className={cn("ad-msg", m.from === "bot" ? "ad-bot" : "ad-client")} data-on={i < nShown}>
                {m.text}
              </p>
            ))}
            {typing && !still ? (
              <p className="ad-msg ad-bot ad-typing" data-on="true">
                <span />
                <span />
                <span />
              </p>
            ) : null}
            <p className="ad-handoff" data-on={showHandoff}>
              <UserRound className="size-3.5 flex-none" />
              {d.handoff}
            </p>
          </div>
        </div>

        <div className="ad-tasks">
          <p className="text-sm font-semibold tracking-[0.08em] text-muted uppercase">{d.tasksTitle}</p>
          <ol className="mt-5 space-y-3">
            {d.tasks.map((tk, i) => (
              <li key={tk.text} className="ad-task" data-on={i < nTasks} style={{ "--k": i } as CSSProperties}>
                <span className="ad-tick">
                  <Check className="size-3.5" />
                </span>
                <span className="ad-time">{tk.time}</span>
                <span className="ad-text">{tk.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      {!still && showHandoff ? (
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-text"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          {d.replay}
        </button>
      ) : null}
    </div>
  );
}
