"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { useMotionPaused } from "@/lib/motionPause";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { SystemServiceCopy } from "@/content/services/sistema";

type Chaos = SystemServiceCopy["chaos"];

const sub = (q: string) => (cb: () => void) => {
  const mq = window.matchMedia(q);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useMedia = (q: string) =>
  useSyncExternalStore(sub(q), () => window.matchMedia(q).matches, () => false);

/**
 * "Todo en un solo lugar": a notebook page, a spreadsheet and a WhatsApp
 * message float apart, tilted; then they are pulled into the middle and the
 * phone in their place shows the same facts as one app (today's orders, an
 * inventory warning). Plays once in view, "Ver de nuevo" replays it. Reduced
 * motion and the pause switch show the app. Illustrative business.
 */
export function ChaosDemo({ c }: { c: Chaos }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const paused = useMotionPaused();
  const still = reduced || paused;
  const [phase, setPhase] = useState(0);
  const [run, setRun] = useState(0);
  const [started, setStarted] = useState(false);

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
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started || still) return;
    const t = [
      window.setTimeout(() => setPhase(0), 0),
      window.setTimeout(() => setPhase(1), 2000), // pulled together, after time to read the "before"
      window.setTimeout(() => setPhase(2), 2700), // the app appears
    ];
    return () => t.forEach(clearTimeout);
  }, [started, still, run]);

  const p = still ? 2 : phase;

  return (
    <div ref={ref} className="cd" data-phase={p}>
      <div className="cd-stage" aria-hidden="true">
        <div className="cd-bit cd-notebook">
          <p className="cd-bit-title">{c.notebook.title}</p>
          {c.notebook.lines.map((l) => (
            <p key={l} className="cd-hand">
              {l}
            </p>
          ))}
        </div>
        <div className="cd-bit cd-sheet">
          <p className="cd-bit-title">{c.sheet.title}</p>
          <table>
            <tbody>
              {c.sheet.rows.map(([a, b]) => (
                <tr key={a}>
                  <td>{a}</td>
                  <td>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="cd-bit cd-chat">
          <WhatsAppIcon className="size-4 flex-none" />
          <span>{c.chat}</span>
        </div>

        <div className="cd-app">
          <div className="cd-app-screen">
            <p className="cd-app-title">{c.app.title}</p>
            <ul>
              {c.app.items.map((it, i) => (
                <li key={it.who} style={{ "--k": i } as CSSProperties}>
                  <span className="cd-who">{it.who}</span>
                  <span className="cd-what">{it.what}</span>
                  <span className="cd-state" data-tone={it.tone}>
                    {it.state}
                  </span>
                </li>
              ))}
            </ul>
            <p className="cd-alert">
              <AlertTriangle className="size-3.5 flex-none" />
              {c.app.alert}
            </p>
          </div>
        </div>
      </div>
      {!still && p >= 2 ? (
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-text"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          {c.replay}
        </button>
      ) : null}
    </div>
  );
}
