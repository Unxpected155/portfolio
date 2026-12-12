"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "@/lib/gsap";
import type { Lang } from "@/content/types";
import { useMotionPaused } from "@/lib/motionPause";

/**
 * The finance app, alive inside the hero phone (design-taste-frontend: one
 * loop inside a phone for software). Built in HTML from the real "Mes" screen
 * with fictional data. Every ~3.5 s an expense is noted: it slides in at the
 * top of the list, "Hoy tienes" counts down and the budget bar shrinks. The
 * visitor can press "Anotar" to note one themself. The loop pauses off screen,
 * on hover or focus, with the pause button, and never runs under reduced motion.
 */

type Expense = { name: string; cat: string; amount: number };

const START = 2_167_040;
const BUDGET = 2_400_000;
const STEP_MS = 3500;
const MAX_ROWS = 4;

const EXPENSES: Record<Lang, Expense[]> = {
  es: [
    { name: "Súper de la semana", cat: "Supermercado · Cuenta BAC", amount: 31_260 },
    { name: "Recibo de luz", cat: "Servicios · Cuenta BAC", amount: 18_730 },
    { name: "Gasolina", cat: "Transporte · Efectivo", amount: 20_000 },
    { name: "Almuerzo", cat: "Restaurantes y salidas · Cuenta BAC", amount: 4_900 },
    { name: "Farmacia", cat: "Salud · Cuenta BAC", amount: 7_350 },
    { name: "Pan y café", cat: "Supermercado · Efectivo", amount: 2_850 },
  ],
  en: [
    { name: "Weekly groceries", cat: "Groceries · BAC account", amount: 31_260 },
    { name: "Power bill", cat: "Utilities · BAC account", amount: 18_730 },
    { name: "Gas", cat: "Transport · Cash", amount: 20_000 },
    { name: "Lunch", cat: "Eating out · BAC account", amount: 4_900 },
    { name: "Pharmacy", cat: "Health · BAC account", amount: 7_350 },
    { name: "Bread and coffee", cat: "Groceries · Cash", amount: 2_850 },
  ],
};

const COPY = {
  es: {
    month: "Diciembre",
    today: "Hoy tienes",
    byAccount: "Ver por cuenta",
    available: "Disponible",
    spent: "Gastado",
    latest: "Últimos movimientos",
    note: "Anotar",
    noteLabel: "Anotar un gasto de prueba",
    noted: "Anotado",
    hint: "Pruébalo: toca «Anotar»",
    tabs: ["Mes", "Movimientos", "Plan", "Metas", "Cuentas"],
    label: "Mi app de finanzas funcionando, con datos ficticios. Puedes anotar un gasto de prueba.",
  },
  en: {
    month: "December",
    today: "You have",
    byAccount: "See by account",
    available: "Available",
    spent: "Spent",
    latest: "Latest expenses",
    note: "Add",
    noteLabel: "Add a sample expense",
    noted: "Added",
    hint: "Try it: tap “Add”",
    tabs: ["Month", "Expenses", "Plan", "Goals", "Accounts"],
    label: "My finance app running, with fictional data. You can add a sample expense.",
  },
} as const;

const RM = "(prefers-reduced-motion: reduce)";
const subscribeRM = (cb: () => void) => {
  const mq = window.matchMedia(RM);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** Costa Rican colones: dots for thousands. */
const crc = (n: number) => "₡" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

type Row = Expense & { id: number };

export function LivePhone({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const list = EXPENSES[lang];
  const root = useRef<HTMLDivElement>(null);
  const totalRef = useRef<HTMLSpanElement>(null);
  const shown = useRef(START);
  const next = useRef(0);
  const uid = useRef(0);
  // Two earlier expenses, so the list is never empty on first sight.
  const [rows, setRows] = useState<Row[]>(() => [
    { ...list[4], id: -1 },
    { ...list[5], id: -2 },
  ]);
  const [balance, setBalance] = useState(START);
  const paused = useMotionPaused();
  const [hold, setHold] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduced = useSyncExternalStore(subscribeRM, () => window.matchMedia(RM).matches, () => false);
  const [announce, setAnnounce] = useState("");
  const [tried, setTried] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const add = (byUser: boolean) => {
    const e = list[next.current % list.length];
    next.current += 1;
    const id = ++uid.current;
    setRows((r) => {
      // After a full round, the month starts over so the numbers stay believable.
      const fresh = r.length >= MAX_ROWS && !byUser ? [] : r;
      return [{ ...e, id }, ...fresh].slice(0, MAX_ROWS);
    });
    setBalance((b) => {
      const base = b - e.amount < START - 120_000 && !byUser ? START : b;
      return base - e.amount;
    });
    if (byUser) setAnnounce(`${t.noted}: ${e.name}, ${crc(e.amount)}`);
  };

  // The loop: only on screen, not paused, not held by hover or focus.
  const running = visible && !paused && !hold && !reduced;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => add(false), STEP_MS);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  // "Hoy tienes" counts to its new value instead of jumping.
  useEffect(() => {
    const el = totalRef.current;
    if (!el) return;
    if (reduced) {
      shown.current = balance;
      el.textContent = crc(balance);
      return;
    }
    const o = { v: shown.current };
    const tw = gsap.to(o, {
      v: balance,
      duration: 0.7,
      ease: "power2.out",
      onUpdate: () => {
        shown.current = o.v;
        el.textContent = crc(o.v);
      },
    });
    return () => {
      tw.kill();
    };
  }, [balance, reduced]);

  const spent = BUDGET - balance;
  const pct = Math.max(8, Math.min(100, (balance / BUDGET) * 100));

  return (
    <div className="mx-auto w-[min(17rem,72vw)]">
      <div
        ref={root}
        role="group"
        aria-label={t.label}
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        onFocus={() => setHold(true)}
        onBlur={() => setHold(false)}
        className="rounded-[2.6rem] bg-navy p-2.5 shadow-[0_30px_60px_-30px_rgb(24_37_68/0.55)] ring-1 ring-cream/10"
      >
        <div className="lp relative aspect-[9/19.5] overflow-hidden rounded-[2.1rem]">
          <div className="lp-screen">
            <div className="lp-top">
              <span className="lp-serif">
                Casa <i>Mora</i>
              </span>
              <span aria-hidden="true" className="lp-menu" />
            </div>
            <div className="lp-month">
              <span aria-hidden="true">‹</span>
              <span className="lp-serif lp-month-name">
                {t.month} <small>2026</small>
              </span>
              <span aria-hidden="true">›</span>
            </div>

            <p className="lp-serif lp-today">
              {t.today} <b ref={totalRef}>{crc(START)}</b>
            </p>
            <p className="lp-link">{t.byAccount}</p>

            <div className="lp-card">
              <div className="lp-bar">
                <span style={{ width: `${pct}%` }} />
              </div>
              <div className="lp-split">
                <div>
                  <span className="lp-dot lp-dot--on" /> {t.available}
                  <b className="lp-serif">{crc(balance)}</b>
                </div>
                <div>
                  <span className="lp-dot" /> {t.spent}
                  <b className="lp-serif">{crc(spent)}</b>
                </div>
              </div>
            </div>

            <p className="lp-serif lp-latest">{t.latest}</p>
            <ul className="lp-rows">
              {rows.map((r) => (
                <li key={r.id} className={reduced ? "lp-row" : "lp-row lp-row--in"}>
                  <span>
                    {r.name}
                    <small>{r.cat}</small>
                  </span>
                  <b>−{crc(r.amount)}</b>
                </li>
              ))}
            </ul>
          </div>

          <button type="button" className="lp-fab" aria-label={t.noteLabel} onClick={() => {
              setTried(true);
              add(true);
            }}>
            <span aria-hidden="true">+</span> {t.note}
          </button>

          <div className="lp-tabs" aria-hidden="true">
            {t.tabs.map((tab, i) => (
              <span key={tab} className={i === 0 ? "lp-tab lp-tab--on" : "lp-tab"}>
                {tab}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Says what can be touched; leaves once the visitor has tried. */}
      <p
        aria-hidden="true"
        data-live-hint
        className={`mx-auto mt-4 flex w-fit items-center gap-2 rounded-full border border-border bg-bg px-4 py-2 text-sm font-semibold text-text transition-opacity duration-300 ${
          tried ? "opacity-0" : "opacity-100"
        }`}
      >
        <span className="size-2 rotate-45 bg-accent" />
        {t.hint}
      </p>
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </div>
  );
}
