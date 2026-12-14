"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Check, Wrench, X } from "lucide-react";
import type { EngineeringNote } from "@/content/types";

type Copy = {
  list: string;
  label: string;
  open: string;
  resolved: string;
  terms: { problem: string; solution: string; check: string };
};

/**
 * "Cómo resuelvo problemas" as a case tracker: one case at a time, chosen from
 * a list of tabs. Each case plays as a ticket: it opens red ("Abierto"), the
 * problem (a failing mark), the fix and the check (a passing mark) arrive in
 * order like a CI checks list, and
 * the ticket closes green ("Resuelto"). It plays when the ticket comes into
 * view and again when another case is picked; nothing rotates on its own.
 *
 * Server render, no JS, reduced motion or paused animations: every case shows
 * resolved and complete.
 */
export function CaseFile({ notes, copy }: { notes: EngineeringNote[]; copy: Copy }) {
  const [active, setActive] = useState(0);
  const [live, setLive] = useState(false);
  const [run, setRun] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();

  // Play the first case once the ticket is actually on screen.
  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLive(true);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pick = (i: number) => {
    setActive(i);
    setRun((r) => r + 1);
    setLive(true);
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = notes.length - 1;
    const to =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (i + 1) % notes.length
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (i - 1 + notes.length) % notes.length
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : -1;
    if (to < 0) return;
    e.preventDefault();
    pick(to);
    tabs.current[to]?.focus();
  };

  const note = notes[active];
  const num = (i: number) => String(i + 1).padStart(2, "0");
  const steps = [
    { term: copy.terms.problem, text: note.problem, kind: "problem" },
    { term: copy.terms.solution, text: note.solution, kind: "solution" },
    { term: copy.terms.check, text: note.check, kind: "check" },
  ];

  return (
    <div className="case-file">
      <div role="tablist" aria-label={copy.list} className="cf-tabs">
        {notes.map((n, i) => (
          <button
            key={n.title}
            ref={(b) => {
              tabs.current[i] = b;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => pick(i)}
            onKeyDown={(e) => onKey(e, i)}
            className="cf-tab"
          >
            <span className="cf-tab-num">{num(i)}</span>
            <span className="cf-tab-title">{n.title}</span>
          </button>
        ))}
      </div>

      <div
        ref={panel}
        role="tabpanel"
        id={`${base}-panel`}
        aria-labelledby={`${base}-tab-${active}`}
        className="cf-ticket"
        data-live={live ? "" : undefined}
      >
        {/* Re-mounting on every pick replays the ticket from "open". */}
        <div key={`${active}-${run}-${live}`} className="cf-play">
          <div className="cf-head">
            <p className="cf-id">
              {copy.label} {num(active)}
            </p>
            <p className="cf-status">
              <span className="cf-status-open">{copy.open}</span>
              <span className="cf-status-done">
                <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
                {copy.resolved}
              </span>
            </p>
          </div>
          <h3 className="cf-title">{note.title}</h3>
          <ol className="cf-steps">
            {steps.map((s, k) => (
              <li key={s.kind} className="cf-step" data-kind={s.kind} style={{ "--s": k } as CSSProperties}>
                <span aria-hidden="true" className="cf-mark">
                  {s.kind === "problem" ? (
                    <X strokeWidth={3} />
                  ) : s.kind === "solution" ? (
                    <Wrench strokeWidth={2.5} />
                  ) : (
                    <Check strokeWidth={3} />
                  )}
                </span>
                <p className="cf-term">{s.term}</p>
                <p className="cf-text">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
