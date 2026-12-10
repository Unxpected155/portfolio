"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { CodeLabCopy } from "@/content/types";

/**
 * The /ingenieria Lab: real-looking code instead of a simulation. Pick a case,
 * then switch between the vulnerable and the fixed version. The lines that
 * change are tinted (grana for the risk, cream for the fix) with a -/+ gutter,
 * so the difference reads like a diff an engineer already knows.
 *
 * Accessible: the cases are an ARIA tablist (arrow keys move between them),
 * the version switch is a pair of pressed buttons, and the explanation is a
 * live region so a screen reader hears what changed.
 */
export function CodeLab({ copy }: { copy: CodeLabCopy }) {
  const [active, setActive] = useState(0);
  const [fixed, setFixed] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  const c = copy.cases[active];
  const lines = fixed ? c.fixed : c.vulnerable;
  const marks = new Set(fixed ? c.fixedMark : c.vulnerableMark);

  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = copy.cases.length;
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? (i + 1) % n
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? (i - 1 + n) % n
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? n - 1
              : -1;
    if (next < 0) return;
    event.preventDefault();
    setActive(next);
    setFixed(false);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[4fr_8fr] lg:gap-12">
      {/* Cases */}
      <div>
        <p id={`${baseId}-cases`} className="text-sm font-bold uppercase tracking-[0.06em] text-muted">
          {copy.casesLabel}
        </p>
        <div
          role="tablist"
          aria-labelledby={`${baseId}-cases`}
          aria-orientation="vertical"
          className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:border-t lg:border-text/20"
        >
          {copy.cases.map((item, i) => {
            const selected = i === active;
            return (
              <button
                key={item.key}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${i}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => {
                  setActive(i);
                  setFixed(false);
                }}
                onKeyDown={(event) => onTabKey(event, i)}
                className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-4 text-left text-base font-semibold transition-colors duration-[120ms] lg:rounded-none lg:border-0 lg:border-b lg:border-text/20 lg:px-0 lg:py-4 lg:text-lg ${
                  selected
                    ? "border-text bg-text text-bg lg:bg-transparent lg:text-text"
                    : "border-border text-muted hover:text-text"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`hidden size-2 rotate-45 lg:block ${selected ? "bg-accent" : "bg-transparent"}`}
                />
                <span className="hidden font-display text-sm text-muted lg:inline">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.title}
              </button>
            );
          })}
        </div>
        <p className="mt-6 hidden text-sm text-muted lg:block">{copy.note}</p>
      </div>

      {/* Code + explanation */}
      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${active}`} className="min-w-0">
        <div className="overflow-hidden rounded-lg bg-navy text-cream">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cream/15 px-4 py-3">
            <span className="font-mono text-sm text-cream/75">{c.file}</span>
            <div className="flex rounded-md bg-cream/10 p-1" role="group" aria-label={c.title}>
              {[false, true].map((isFixed) => {
                const on = fixed === isFixed;
                return (
                  <button
                    key={String(isFixed)}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setFixed(isFixed)}
                    className={`min-h-11 cursor-pointer rounded px-4 text-sm font-bold transition-colors duration-[120ms] ${
                      on
                        ? isFixed
                          ? "bg-cream text-navy"
                          : "bg-grana text-cream"
                        : "text-cream/80 hover:text-cream"
                    }`}
                  >
                    {isFixed ? copy.fixed : copy.vulnerable}
                  </button>
                );
              })}
            </div>
          </div>

          <pre className="overflow-x-auto py-4 font-mono text-[0.8125rem] leading-7 sm:text-sm">
            <code className="grid min-w-max">
              {lines.map((line, i) => {
                const marked = marks.has(i);
                return (
                  <span
                    key={`${fixed}-${i}`}
                    className={`grid grid-cols-[2.75rem_1.25rem_1fr] pr-6 ${
                      marked ? (fixed ? "bg-cream/12" : "bg-grana/35") : ""
                    }`}
                  >
                    <span aria-hidden="true" className="select-none pr-3 text-right text-cream/45">
                      {i + 1}
                    </span>
                    <span aria-hidden="true" className={`select-none ${fixed ? "text-cream" : "text-grana-light"}`}>
                      {marked ? (fixed ? "+" : "−") : ""}
                    </span>
                    <span className="whitespace-pre">{line || " "}</span>
                  </span>
                );
              })}
            </code>
          </pre>
        </div>

        <dl aria-live="polite" className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <dt className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.06em] text-muted">
              <span aria-hidden="true" className={`size-2 rotate-45 ${fixed ? "bg-text" : "bg-accent"}`} />
              {fixed ? copy.fixLabel : copy.risk}
            </dt>
            <dd className="mt-1 text-lg leading-relaxed">{fixed ? c.fix : c.risk}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold uppercase tracking-[0.06em] text-muted">{copy.detect}</dt>
            <dd className="mt-1 text-lg leading-relaxed">{c.detect}</dd>
          </div>
        </dl>
        <p className="mt-6 text-sm text-muted lg:hidden">{copy.note}</p>
      </div>
    </div>
  );
}
