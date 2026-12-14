import type { CSSProperties, ReactNode } from "react";
import { ServicePortrait } from "@/components/services/ServicePortrait";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Boxes,
  CalendarDays,
  Package,
  Plus,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import { InView } from "@/components/motion/InView";
import { InviteHeading } from "@/components/motion/InviteHeading";
import { Magnetic } from "@/components/motion/Magnetic";
import { ChaosDemo } from "@/components/services/ChaosDemo";
import { Button } from "@/components/ui/Button";
import { PhonePreview } from "@/components/ui/PhonePreview";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { Lang } from "@/content/types";
import type { SystemServiceCopy } from "@/content/services/sistema";
import { whatsappHref } from "@/lib/site";

const step = (i: number) => ({ "--i": i }) as CSSProperties;
const ICONS = [Package, Boxes, CalendarDays, Users, Wallet];

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`rv text-[length:var(--text-h1)] leading-[1.06] tracking-[-0.03em] ${className}`} style={step(0)}>
      {children}
    </h2>
  );
}

/** Numbered list with the care-plan entrance (hairline, numeral that fills grana, words). */
export function Numbered({ items, terms }: { items: { title: string; body: string }[]; terms: string }) {
  return (
    <InView className="care-list" threshold={0.25}>
      <ol className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
        {items.map((it, i) => (
          <li key={it.title} className="care-item relative pt-5" style={step(i)}>
            <span aria-hidden="true" className="care-rule" />
            <span aria-hidden="true" className="care-num">
              <span>{String(i + 1).padStart(2, "0")}</span>
            </span>
            <span className="care-text mt-3 block text-lg font-semibold text-text">{it.title}</span>
            <span className="care-text mt-1 block text-base text-muted">{it.body}</span>
          </li>
        ))}
      </ol>
      <p className="care-terms mt-9 flex gap-3 border-t border-border pt-6 text-base text-text">
        <span aria-hidden="true" className="care-diamond mt-[0.55em] size-2 flex-none bg-accent" />
        {terms}
      </p>
    </InView>
  );
}

/**
 * "Sistema a la medida": the client's problem first, the same facts scattered
 * then gathered into one app, what can be built, the paid assessment, the
 * phases, a system already in daily use, security, care, questions and the
 * closing "Hablemos". Copy lives in content/services/sistema.ts.
 */
export function SystemServicePage({ lang, c, back }: { lang: Lang; c: SystemServiceCopy; back: string }) {
  const wa = whatsappHref(lang, c.waMessage);
  const waExternal = wa.startsWith("http");
  const cta = c.close.heading.replace(/\.$/, "");

  return (
    <>
      {/* 1 · The problem and the promise */}
      <section className="flex min-h-[88svh] items-center pt-24 pb-16 sm:pt-28">
        <div className="relative mx-auto w-full max-w-[1200px] px-6">
          <ServicePortrait lang={lang} />
          <Link
            href={`/${lang}#servicios`}
            className="group inline-flex min-h-12 items-center gap-2 text-muted transition-colors hover:text-text"
          >
            <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden="true" />
            {back}
          </Link>
          <p className="enter mt-8 flex items-center gap-3 text-base font-semibold text-muted" style={step(0)}>
            <span aria-hidden="true" className="size-2 rotate-45 bg-accent" />
            {c.label}
          </p>
          <h1
            className="enter mt-4 max-w-[16ch] text-[length:var(--text-display)] leading-[1.03] tracking-[-0.035em]"
            style={step(1)}
          >
            {c.title}
          </h1>
          <p
            className="enter mt-6 max-w-[24ch] font-display text-[length:var(--text-h2)] font-semibold leading-[1.15] text-text"
            style={step(2)}
          >
            {c.pain}
          </p>
          <p className="enter mt-4 max-w-[48ch] text-base text-muted sm:text-lg" style={step(3)}>
            {c.lead}
          </p>
          <div className="enter mt-8" style={step(4)}>
            <Magnetic strength={0.18}>
              <Button href={wa} external={waExternal} dataPrimaryCta>
                <WhatsAppIcon className="size-5" />
                {cta}
              </Button>
            </Magnetic>
            <p className="mt-3 max-w-[46ch] text-base text-muted">{c.reassurance}</p>
          </div>
        </div>
      </section>

      {/* 2 · Scattered today, one place tomorrow */}
      <section className="border-t border-border pt-[var(--space-tight)] pb-[var(--space-tight)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <InView>
            <H2 className="max-w-[22ch]">{c.contrast.heading}</H2>
            <p className="rv mt-4 text-base text-muted sm:text-lg" style={step(1)}>
              {c.contrast.body}
            </p>
          </InView>
          <div className="mt-10 sm:mt-12">
            <ChaosDemo c={c.chaos} />
          </div>
        </div>
      </section>

      {/* 3 · What can be built */}
      <section className="border-t border-border py-[var(--space-tight)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <InView>
            <H2>{c.build.heading}</H2>
          </InView>
          <InView as="ul" className="build-list mt-10 border-t border-border" threshold={0.2}>
            {c.build.items.map((it, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <li
                  key={it.title}
                  className="build-row grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-1 border-b border-border py-6 sm:grid-cols-[auto_minmax(0,18rem)_1fr] sm:gap-x-10"
                  style={step(i)}
                >
                  <span className="build-icon grid size-11 place-items-center rounded-xl bg-surface text-accent" aria-hidden="true">
                    <Icon className="size-5" />
                  </span>
                  <span className="text-lg font-semibold text-text sm:text-xl">{it.title}</span>
                  <span className="col-start-2 text-base text-muted sm:col-start-auto">{it.body}</span>
                </li>
              );
            })}
          </InView>
          <InView>
            <p className="rv mt-8 flex items-center gap-3 text-base font-semibold text-text" style={step(0)}>
              <Plus className="size-4 text-accent" aria-hidden="true" />
              {c.build.all}
            </p>
          </InView>
        </div>
      </section>

      {/* 4 · The assessment */}
      <section className="border-t border-border py-[var(--space-tight)]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <InView>
            <H2 className="max-w-[14ch]">{c.diagnosis.heading}</H2>
            <p className="rv mt-4 max-w-[40ch] text-base text-muted" style={step(1)}>
              {c.diagnosis.lead}
            </p>
          </InView>
          <Numbered items={c.diagnosis.items} terms={c.diagnosis.terms} />
        </div>
      </section>

      {/* 5 · Phases */}
      <section className="border-t border-border py-[var(--space-tight)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <InView>
            <H2>{c.phases.heading}</H2>
          </InView>
          <InView as="ol" className="steps-track mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" threshold={0.4}>
            {c.phases.items.map((item, i) => (
              <li key={item} className="step-item" style={step(i)}>
                <span className="step-num font-display text-[length:var(--text-h2)] leading-none font-semibold tabular-nums" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="step-line mt-4" aria-hidden="true">
                  <span className="step-node" />
                </span>
                <span className="step-text mt-5 block text-lg font-semibold text-text">{item}</span>
              </li>
            ))}
          </InView>
          <InView>
            <p className="rv mt-10 flex max-w-[52ch] gap-3 text-base text-muted" style={step(0)}>
              <span aria-hidden="true" className="mt-[0.55em] size-2 flex-none rotate-45 bg-accent" />
              {c.phases.body}
            </p>
          </InView>
        </div>
      </section>

      {/* 6 · Proof: a system in daily use */}
      <section className="border-t border-border py-[var(--space-tight)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <InView>
            <H2>{c.proof.heading}</H2>
          </InView>
          <InView as="article" className="mt-12 grid gap-10 lg:grid-cols-[6fr_6fr] lg:items-center lg:gap-16" threshold={0.2}>
            <div className="rv relative mx-auto grid w-full max-w-[30rem] grid-cols-2 gap-5" style={step(0)}>
              <div aria-hidden="true" className="work-plane" />
              <div className="relative translate-y-6">
                <PhonePreview
                  size="sm"
                  lang={lang}
                  src="/proyectos/finanzas/movimientos-claro.webp"
                  label={lang === "es" ? "Pantalla de movimientos de la app, con los gastos del mes por día" : "Transactions screen of the app, with the month's expenses by day"}
                />
              </div>
              <div className="relative -translate-y-2">
                <PhonePreview
                  size="sm"
                  lang={lang}
                  src="/proyectos/finanzas/plan-oscuro.webp"
                  label={lang === "es" ? "Pantalla del presupuesto del mes en modo oscuro" : "Monthly budget screen in dark mode"}
                />
              </div>
            </div>
            <div className="relative">
              <p className="rv text-base font-semibold text-muted" style={step(1)}>
                {c.proof.meta}
              </p>
              <h3 className="rv mt-2 text-[length:var(--text-h2)] leading-[1.1] tracking-[-0.02em]" style={step(1)}>
                {c.proof.name}
              </h3>
              <p className="rv mt-5 text-base text-muted" style={step(2)}>
                {c.proof.body}
              </p>
              <div className="rv mt-6 flex flex-wrap gap-x-8 gap-y-2" style={step(3)}>
                <Link
                  href={`/${lang}/work/finanzas`}
                  className="group inline-flex min-h-12 items-center gap-2 font-semibold text-text underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent"
                >
                  {c.proof.link}
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href={`/${lang}/ingenieria`}
                  className="inline-flex min-h-12 items-center gap-2 text-muted transition-colors hover:text-text"
                >
                  {c.proof.more}
                </Link>
              </div>
            </div>
          </InView>
        </div>
      </section>

      {/* 7 · Security, his strength, said plainly */}
      <section className="border-t border-border py-[var(--space-tight)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <InView>
            <H2>{c.security.heading}</H2>
          </InView>
          <InView as="ul" className="build-list mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2" threshold={0.3}>
            {c.security.items.map((it, i) => (
              <li key={it} className="build-row flex gap-4 text-lg text-text" style={step(i)}>
                <ShieldCheck className="build-icon mt-1 size-5 flex-none text-accent" aria-hidden="true" />
                {it}
              </li>
            ))}
          </InView>
        </div>
      </section>

      {/* 8 · Care */}
      <section className="border-t border-border py-[var(--space-tight)]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <InView>
            <H2 className="max-w-[16ch]">{c.care.heading}</H2>
            <p className="rv mt-4 max-w-[40ch] text-base text-muted" style={step(1)}>
              {c.care.lead}
            </p>
          </InView>
          <Numbered items={c.care.items} terms={c.care.terms} />
        </div>
      </section>

      {/* 9 · Questions */}
      <section className="border-t border-border py-[var(--space-tight)]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-6 lg:grid-cols-[4fr_8fr] lg:gap-16">
          <InView className="lg:sticky lg:top-32 lg:self-start">
            <H2>{c.faq.heading}</H2>
          </InView>
          <div className="border-t border-border">
            {c.faq.items.map((item) => (
              <details key={item.q} className="faq group border-b border-border">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-text">
                  {item.q}
                  <Plus
                    className="size-5 flex-none text-accent transition-transform duration-300 ease-[var(--ease-out-expo)] group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-[60ch] pb-6 text-base text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10 · Close */}
      <section className="border-t border-border pt-[var(--space-pause)] pb-[var(--space-section)]">
        <InView className="mx-auto max-w-[1200px] px-6" threshold={0.5}>
          <InviteHeading
            text={c.close.heading}
            className="text-[length:var(--text-invite)] leading-[0.95] tracking-[-0.045em]"
          />
        </InView>
        <InView className="mx-auto mt-10 flex max-w-[1200px] flex-col gap-8 px-6 lg:flex-row lg:items-end lg:justify-between">
          <p className="rv max-w-[32rem] text-lg" style={step(1)}>
            {c.close.body}
          </p>
          <div className="rv" style={step(2)}>
            <Magnetic strength={0.18}>
              <Button href={wa} external={waExternal} dataPrimaryCta>
                <WhatsAppIcon className="size-5" />
                {cta}
              </Button>
            </Magnetic>
            <p className="mt-3 text-base text-muted">{c.close.response}</p>
          </div>
        </InView>
      </section>
    </>
  );
}
