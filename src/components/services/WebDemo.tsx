"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, RotateCcw, Search, ShieldCheck } from "lucide-react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useMotionPaused } from "@/lib/motionPause";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { cn } from "@/lib/cn";
import type { WebServiceCopy } from "@/content/services/pagina-web";

type Demo = WebServiceCopy["demo"];

const sub = (q: string) => (cb: () => void) => {
  const mq = window.matchMedia(q);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useMedia = (q: string) =>
  useSyncExternalStore(sub(q), () => window.matchMedia(q).matches, () => false);

/**
 * The example business's site inside a phone. Both animations drive the same
 * object: each part (domain, design, "found", WhatsApp button, care) switches
 * on through `data-on`, so the site is built and used, never cut between
 * pictures. Illustrative: "Tu negocio" is not a client.
 */
export function MiniSite({
  d,
  on,
  typedDomain,
  tap,
}: {
  d: Demo;
  on: { url: boolean; design: boolean; found: boolean; wa: boolean; care: boolean };
  typedDomain?: string;
  tap?: boolean;
}) {
  return (
    <div className="ms-phone" aria-hidden="true">
      <div className="ms-screen">
        <div className="ms-url" data-on={on.url}>
          <span className="ms-lock" />
          <span>{typedDomain ?? d.domain}</span>
        </div>
        <div className="ms-site" data-on={on.design}>
          <div className="ms-nav">
            <span className="ms-logo" />
            <span>{d.business}</span>
          </div>
          <div className="ms-hero" />
          <p className="ms-tagline">{d.tagline}</p>
          <span className="ms-line" />
          <span className="ms-line ms-line--short" />
          <span className={cn("ms-wa", tap && "ms-tap")} data-on={on.wa}>
            <WhatsAppIcon className="size-3.5" />
            {d.cta}
          </span>
        </div>
        <span className="ms-badge ms-badge--found" data-on={on.found}>
          <Search className="size-3" />
          {d.found}
        </span>
        <span className="ms-badge ms-badge--care" data-on={on.care}>
          <ShieldCheck className="size-3" />
          {d.care}
        </span>
      </div>
    </div>
  );
}

/**
 * Animation A, "te encuentran": a search is typed, the example business shows
 * up among the results (not promised first), a tap opens its site in the
 * phone, a tap on its WhatsApp button and a customer's message arrives. Plays
 * once when it comes into view; "Ver de nuevo" replays it. Reduced motion and
 * the site's pause switch show the last frame.
 */
export function SearchDemo({ d }: { d: Demo }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const paused = useMotionPaused();
  const still = reduced || paused;
  const [run, setRun] = useState(0);
  const [phase, setPhase] = useState(0);
  const [typed, setTyped] = useState(0);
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
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    at(0, () => {
      setPhase(0);
      setTyped(0);
    });
    const per = 55;
    for (let i = 1; i <= d.query.length; i++) at(300 + i * per, () => setTyped(i));
    let t = 300 + d.query.length * per;
    at((t += 350), () => setPhase(1)); // results
    at((t += 900), () => setPhase(2)); // tap on our result
    at((t += 450), () => setPhase(3)); // site opens in the phone
    at((t += 1100), () => setPhase(4)); // tap on WhatsApp
    at((t += 450), () => setPhase(5)); // the message arrives
    return () => timers.forEach(clearTimeout);
  }, [started, still, run, d.query.length]);

  const p = still ? 5 : phase;
  const q = still ? d.query : d.query.slice(0, typed);

  return (
    <div ref={ref} className="sd" data-phase={p}>
      <div className="sd-search">
        <div className="sd-bar">
          <Search className="size-4 flex-none text-muted" aria-hidden="true" />
          <span className="sd-query">
            {q}
            <span className="sd-caret" aria-hidden="true" />
          </span>
        </div>
        <ul className="sd-results" aria-hidden="true">
          <li className="sd-skel" />
          <li className={cn("sd-ours", p === 2 && "ms-tap")}>
            <span className="sd-domain">{d.domain}</span>
            <span className="sd-title">
              {d.business} · {d.tagline}
            </span>
            <span className="sd-desc">{d.result}</span>
          </li>
          <li className="sd-skel" />
        </ul>
      </div>

      <div className="sd-phone">
        <MiniSite d={d} on={{ url: p >= 3, design: p >= 3, found: false, wa: p >= 3, care: false }} tap={p === 4} />
        <div className="sd-chat" data-on={p >= 5}>
          <WhatsAppIcon className="size-4 flex-none" />
          <span>{d.message}</span>
        </div>
      </div>

      {!still && p >= 5 ? (
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="sd-replay inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-text"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          {d.replay}
        </button>
      ) : null}
    </div>
  );
}

/**
 * Animation B, "tu página se arma": on a computer with motion allowed the
 * section holds while it is scrolled; the scroll position alone sets which of
 * the four promises is lit, and the phone builds that part of the site (found
 * in searches, the WhatsApp button, the domain, the care badge). Phones and
 * reduced motion light the promises one after another once in view.
 */
export function BuildPhone({
  d,
  pillars,
}: {
  d: Demo;
  pillars: { title: string; body: string }[];
}) {
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const desk = useMedia("(min-width: 1024px)");
  const pinned = desk && !reduced;
  const wrap = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const [domainTyped, setDomainTyped] = useState(0);

  useGSAP(
    () => {
      if (!pinned || !wrap.current) return;
      const st = ScrollTrigger.create({
        trigger: wrap.current,
        start: "top top",
        end: "+=180%",
        pin: true,
        refreshPriority: 1,
        onUpdate: (self) => setStage(Math.min(4, 1 + Math.floor(self.progress * 4))),
        onLeaveBack: () => setStage(0),
      });
      ScrollTrigger.refresh();
      return () => st.kill();
    },
    { dependencies: [pinned] },
  );

  // Phones and reduced motion: light the promises in order once the list is in view.
  useEffect(() => {
    if (pinned || reduced || !wrap.current) return;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        [1, 2, 3, 4].forEach((s, i) => timers.push(window.setTimeout(() => setStage(s), 300 + i * 900)));
      },
      { threshold: 0.35 },
    );
    io.observe(wrap.current);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [pinned, reduced]);

  // The domain types itself in the address bar when its promise lights up.
  useEffect(() => {
    if (stage < 3) {
      const reset = window.setTimeout(() => setDomainTyped(0), 0);
      return () => clearTimeout(reset);
    }
    if (reduced) return;
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setDomainTyped(i);
      if (i >= d.domain.length) clearInterval(id);
    }, 45);
    return () => clearInterval(id);
  }, [stage, reduced, d.domain.length]);

  // Reduced motion: every promise lit, the domain written out.
  const shown = reduced ? 4 : stage;
  const domain = reduced ? d.domain : d.domain.slice(0, domainTyped);

  return (
    <div ref={wrap} className="bp lg:flex lg:min-h-svh lg:items-center">
      <div className="grid w-full items-center gap-12 lg:grid-cols-[6fr_5fr] lg:gap-16">
        <ol className="space-y-2">
          {pillars.map((pl, i) => {
            const lit = shown >= i + 1;
            const current = shown === i + 1;
            return (
              <li
                key={pl.title}
                className={cn(
                  "bp-item rounded-2xl border p-5 transition-[border-color,background-color,opacity] duration-500 sm:p-6",
                  current ? "border-border bg-surface" : "border-transparent",
                  lit ? "opacity-100" : "opacity-75",
                )}
              >
                <span className="flex items-center gap-3 text-lg font-semibold text-text sm:text-xl">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-6 flex-none place-items-center rounded-full border transition-colors duration-500",
                      lit ? "border-accent bg-accent text-on-accent" : "border-border",
                    )}
                  >
                    {lit ? <Check className="size-3.5" /> : null}
                  </span>
                  {pl.title}
                </span>
                <span className="mt-2 block pl-9 text-base text-muted">{pl.body}</span>
              </li>
            );
          })}
        </ol>
        <div className="flex justify-center">
          <MiniSite
            d={d}
            on={{ url: true, design: true, found: shown >= 1, wa: shown >= 2, care: shown >= 4 }}
            typedDomain={shown >= 3 ? domain : "·····"}
          />
        </div>
      </div>
    </div>
  );
}
