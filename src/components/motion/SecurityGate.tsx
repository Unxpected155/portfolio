"use client";

import { useMemo, useRef, useState } from "react";
import { ShieldAlert, ShieldCheck, RotateCcw } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type LineKind =
  | "cmd"
  | "ok"
  | "scan"
  | "fail"
  | "detail"
  | "blocked"
  | "divider"
  | "fix"
  | "passed"
  | "prompt";

type Line = { kind: LineKind; text: string };

// Static log. Module scope so the memoized screen stays referentially stable
// and the parent's re-renders (narration / LED) never clobber the typed text.
const LINES: Line[] = [
  { kind: "cmd", text: "npm ci" },
  { kind: "ok", text: "1,284 dependencies installed" },
  { kind: "cmd", text: "snyk test --severity-threshold=high" },
  { kind: "scan", text: "scanning dependencies…" },
  { kind: "fail", text: "critical   lodash@4.17.20" },
  { kind: "detail", text: "CVE-2021-23337 · command injection" },
  { kind: "blocked", text: "BUILD BLOCKED" },
  { kind: "divider", text: "auto-remediation" },
  { kind: "fix", text: "lodash → 4.17.21 · re-test" },
  { kind: "cmd", text: "snyk test --severity-threshold=high" },
  { kind: "ok", text: "0 vulnerabilities" },
  { kind: "passed", text: "BUILD PASSED · deployed" },
  { kind: "prompt", text: "" },
];

/**
 * An auto-playing CI/CD "security gate" terminal. It reads like a live session:
 * the commands are TYPED character by character with a blinking caret, the tool
 * OUTPUT prints line by line, the gate BLOCKS a vulnerable build, the fix bumps
 * the version, and a re-run passes. A trailing prompt keeps blinking at the end.
 * Plays once on scroll, replayable. Reduced-motion / no-JS shows the full log
 * statically (commands un-typed, no carets).
 */
export function SecurityGate({
  caption,
  replayLabel,
  narrate,
}: {
  caption: string;
  replayLabel: string;
  narrate: { scanning: string; blocked: string; passed: string };
}) {
  const reduced = useReducedMotion();
  const screenRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [phase, setPhase] = useState<"idle" | "run" | "done">(
    reduced ? "done" : "idle",
  );
  // Plain-language narration, synced to the timeline so a non-technical visitor
  // can read what each step means while the jargon types itself out.
  const [narrateKey, setNarrateKey] = useState<
    "scanning" | "blocked" | "passed"
  >(reduced ? "passed" : "scanning");

  // Rendered once; GSAP owns the DOM inside it from here on. Because the element
  // reference is stable, React skips reconciling it when narration/LED state
  // changes, so the typed text is never reset mid-animation.
  const screenRows = useMemo(
    () => LINES.map((line, i) => <Row key={i} line={line} />),
    [],
  );

  useGSAP(
    () => {
      const screen = screenRef.current;
      if (!screen) return;
      const rows = gsap.utils.toArray<HTMLElement>(".gate-row", screen);

      if (reduced) {
        gsap.set(rows, { opacity: 1, y: 0 });
        rows.forEach((row, i) => {
          const typeEl = row.querySelector<HTMLElement>(".gate-type");
          if (typeEl) typeEl.textContent = LINES[i].text;
        });
        return;
      }

      // Reset to the "empty terminal" state (also re-run on replay).
      const prep = () => {
        gsap.set(rows, { opacity: 0, y: 4 });
        rows.forEach((row) => {
          const typeEl = row.querySelector<HTMLElement>(".gate-type");
          if (typeEl) typeEl.textContent = "";
          row.querySelector(".gate-caret")?.classList.remove("on");
        });
      };
      prep();

      const tl = gsap.timeline({
        paused: true,
        onStart: () => {
          setPhase("run");
          setNarrateKey("scanning");
        },
        onComplete: () => setPhase("done"),
      });
      tl.add(prep, 0);

      rows.forEach((row, i) => {
        const kind = row.dataset.kind as LineKind;
        const lead = kind === "blocked" || kind === "passed" ? 0.26 : 0;

        // Print the line (output) or bring up the prompt (before typing).
        tl.to(
          row,
          {
            opacity: 1,
            y: 0,
            duration: kind === "cmd" || kind === "prompt" ? 0.12 : 0.16,
            ease: "power2.out",
            onStart:
              kind === "blocked"
                ? () => setNarrateKey("blocked")
                : kind === "passed"
                  ? () => setNarrateKey("passed")
                  : undefined,
          },
          `+=${0.1 + lead}`,
        );

        // Flash the whole terminal in the phase colour so the state change is
        // felt even when the eye is on the typing, not the narration above.
        if (kind === "blocked" || kind === "passed") {
          const card = cardRef.current;
          if (card) {
            const glow =
              kind === "blocked"
                ? "var(--color-danger)"
                : "var(--color-success)";
            const base = "0 24px 60px -28px rgba(0,0,0,0.8)";
            tl.to(
              card,
              {
                boxShadow: `0 0 0 1.5px ${glow}, 0 0 32px -2px ${glow}, ${base}`,
                duration: 0.2,
                ease: "power2.out",
              },
              "<",
            );
            tl.to(card, { boxShadow: base, duration: 0.85, ease: "power2.out" });
          }
        }

        // Commands get typed out, with the caret blinking as it goes.
        if (kind === "cmd") {
          const typeEl = row.querySelector<HTMLElement>(".gate-type");
          const caret = row.querySelector<HTMLElement>(".gate-caret");
          const text = LINES[i].text;
          const counter = { n: 0 };
          tl.add(() => caret?.classList.add("on"));
          tl.to(counter, {
            n: text.length,
            duration: gsap.utils.clamp(0.3, 1.2, text.length * 0.04),
            ease: "none",
            onUpdate: () => {
              if (typeEl) typeEl.textContent = text.slice(0, Math.round(counter.n));
            },
          });
          tl.add(() => caret?.classList.remove("on"), "+=0.4");
        }

        // The scanner "works" for a beat before the result lands.
        if (kind === "scan") tl.to({}, { duration: 0.6 });

        // Final prompt keeps blinking — the session looks live and ready.
        if (kind === "prompt") {
          const caret = row.querySelector<HTMLElement>(".gate-caret");
          tl.add(() => caret?.classList.add("on"));
        }
      });

      tlRef.current = tl;

      ScrollTrigger.create({
        trigger: screen,
        start: "top 72%",
        once: true,
        onEnter: () => tl.play(),
      });
    },
    { dependencies: [reduced], scope: screenRef },
  );

  const replay = () => {
    const tl = tlRef.current;
    if (!tl) return;
    setPhase("run");
    setNarrateKey("scanning");
    tl.restart();
  };

  const ledClass =
    phase === "done"
      ? "bg-success shadow-[0_0_10px_var(--color-success)]"
      : phase === "run"
        ? "bg-highlight shadow-[0_0_10px_var(--color-highlight)]"
        : "bg-border";
  const ledLabel =
    phase === "done" ? "passed" : phase === "run" ? "running" : "idle";

  const narrationDot =
    narrateKey === "passed"
      ? "bg-success"
      : narrateKey === "blocked"
        ? "bg-danger"
        : "bg-highlight";

  return (
    <div className="mx-auto max-w-2xl">
      {/* Plain-language layer: anyone can follow this even if the terminal reads as noise. */}
      <div className="mb-5 flex items-start gap-3" aria-live="polite">
        <span
          className="relative mt-[0.45rem] flex size-2.5 shrink-0"
          aria-hidden="true"
        >
          {!reduced ? (
            <span
              key={narrateKey}
              className={`gate-ping absolute inset-0 rounded-full ${narrationDot}`}
            />
          ) : null}
          <span
            className={`relative size-2.5 rounded-full transition-colors duration-300 ${narrationDot}`}
          />
        </span>
        <p
          key={narrateKey}
          className={`min-h-[3.25rem] text-[15px] leading-snug text-text/90 sm:min-h-[2.75rem] sm:text-base ${
            reduced ? "" : "gate-narrate"
          }`}
        >
          {narrate[narrateKey]}
        </p>
      </div>

      <div
        ref={cardRef}
        className="overflow-hidden rounded-2xl border border-border bg-bg shadow-[0_24px_60px_-28px_rgba(0,0,0,0.8)]"
      >
        {/* Window chrome */}
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-3 rounded-full bg-surface-2" />
            <span className="size-3 rounded-full bg-surface-2" />
            <span className="size-3 rounded-full bg-surface-2" />
          </div>
          <span className="flex-1 text-center font-mono text-xs text-faint">
            ci/cd · security gate
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className={`size-2 rounded-full transition-colors ${ledClass}`} />
            <span className="w-14 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
              {ledLabel}
            </span>
          </span>
        </div>

        {/* Screen */}
        <div
          ref={screenRef}
          className="space-y-1.5 px-5 py-6 font-mono text-[13px] leading-relaxed sm:text-sm"
        >
          {screenRows}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="font-mono text-xs text-faint">{caption}</p>
        {!reduced && phase === "done" ? (
          <button
            type="button"
            onClick={replay}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent/40 hover:text-text"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            {replayLabel}
          </button>
        ) : null}
      </div>
    </div>
  );
}

function Row({ line }: { line: Line }) {
  const base = "gate-row";

  switch (line.kind) {
    case "cmd":
      return (
        <div className={base} data-kind="cmd">
          <span className="text-accent" aria-hidden="true">
            ${" "}
          </span>
          <span className="gate-type text-text">{line.text}</span>
          <span className="gate-caret" aria-hidden="true" />
        </div>
      );
    case "ok":
      return (
        <div className={base} data-kind="ok">
          <span className="text-success" aria-hidden="true">
            ✓{" "}
          </span>
          <span className="text-muted">{line.text}</span>
        </div>
      );
    case "scan":
      return (
        <div className={`${base} text-faint`} data-kind="scan">
          <span aria-hidden="true">⟳ </span>
          {line.text}
        </div>
      );
    case "fail":
      return (
        <div className={base} data-kind="fail">
          <span className="text-danger" aria-hidden="true">
            ✗{" "}
          </span>
          <span className="text-text">{line.text}</span>
        </div>
      );
    case "detail":
      return (
        <div className={`${base} pl-5 text-xs text-faint`} data-kind="detail">
          {line.text}
        </div>
      );
    case "divider":
      return (
        <div
          className={`${base} flex items-center gap-3 py-1 text-[10px] uppercase tracking-[0.22em] text-faint`}
          data-kind="divider"
        >
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
          {line.text}
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
        </div>
      );
    case "fix":
      return (
        <div className={base} data-kind="fix">
          <span className="text-accent" aria-hidden="true">
            →{" "}
          </span>
          <span className="text-text">{line.text}</span>
        </div>
      );
    case "blocked":
      return (
        <div
          className={`${base} rounded-lg border border-danger/40 bg-danger/10 px-3 py-2.5`}
          data-kind="blocked"
        >
          <p className="flex items-center gap-2 font-semibold text-danger">
            <ShieldAlert className="size-4" aria-hidden="true" />
            {line.text}
          </p>
        </div>
      );
    case "passed":
      return (
        <div
          className={`${base} rounded-lg border border-success/40 bg-success/10 px-3 py-2.5`}
          data-kind="passed"
        >
          <p className="flex items-center gap-2 font-semibold text-success">
            <ShieldCheck className="size-4" aria-hidden="true" />
            {line.text}
          </p>
        </div>
      );
    case "prompt":
      return (
        <div className={`${base} gate-prompt`} data-kind="prompt">
          <span className="text-accent" aria-hidden="true">
            ${" "}
          </span>
          <span className="gate-caret" aria-hidden="true" />
        </div>
      );
  }
}
