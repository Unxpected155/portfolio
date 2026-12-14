import type { CSSProperties } from "react";
import { ServicePortrait } from "@/components/services/ServicePortrait";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Plus, Receipt } from "lucide-react";
import { InView } from "@/components/motion/InView";
import { InviteHeading } from "@/components/motion/InviteHeading";
import { Magnetic } from "@/components/motion/Magnetic";
import { AssistantDemo } from "@/components/services/AssistantDemo";
import { H2, Numbered } from "@/components/services/SystemServicePage";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { Lang } from "@/content/types";
import type { AutomationServiceCopy } from "@/content/services/automatizaciones";
import { whatsappHref } from "@/lib/site";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * "Automatizaciones con IA": the problem, a day with the assistant (chat and
 * tasks), two packages, the running costs said up front, how we work, a real
 * AI project, care, questions and the closing "Hablemos".
 * Copy lives in content/services/automatizaciones.ts.
 */
export function AutomationServicePage({ lang, c, back }: { lang: Lang; c: AutomationServiceCopy; back: string }) {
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
            className="enter mt-4 max-w-[17ch] text-[length:var(--text-display)] leading-[1.03] tracking-[-0.035em]"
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

      {/* 2 · A day with the assistant */}
      <section className="border-t border-border py-[var(--space-tight)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <InView>
            <H2>{c.demoIntro.heading}</H2>
            <p className="rv mt-4 text-base text-muted sm:text-lg" style={step(1)}>
              {c.demoIntro.body}
            </p>
          </InView>
          <div className="mt-10 sm:mt-12">
            <AssistantDemo d={c.demo} />
          </div>
        </div>
      </section>

      {/* 3 · Two packages */}
      <section className="border-t border-border py-[var(--space-tight)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <InView>
            <H2>{c.packages.heading}</H2>
          </InView>
          <InView className="mt-10 grid gap-5 lg:grid-cols-2">
            {c.packages.items.map((pk, i) => (
              <article key={pk.name} className="rv flex flex-col rounded-3xl border border-border p-7 sm:p-9" style={step(i)}>
                <h3 className="text-[length:var(--text-h2)] leading-[1.1] tracking-[-0.02em]">{pk.name}</h3>
                <p className="mt-2 text-base text-muted">{pk.pain}</p>
                <span aria-hidden="true" className="mt-6 block h-px w-full bg-border" />
                <ul className="mt-6 space-y-3">
                  {pk.features.map((f) => (
                    <li key={f} className="flex gap-3 text-base text-text">
                      <Check className="mt-1 size-4 flex-none text-accent" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <a
                    href={whatsappHref(lang, pk.message)}
                    {...(waExternal ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                    className="group inline-flex min-h-12 items-center gap-2 font-semibold text-text underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent"
                  >
                    {pk.cta}
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </InView>
          <InView>
            <p className="rv mt-8 flex items-center gap-3 text-base font-semibold text-text" style={step(0)}>
              <Plus className="size-4 text-accent" aria-hidden="true" />
              {c.packages.both}
            </p>
          </InView>
        </div>
      </section>

      {/* 4 · Running costs, said up front */}
      <section className="border-t border-border py-[var(--space-tight)]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <InView>
            <H2 className="max-w-[16ch]">{c.costs.heading}</H2>
          </InView>
          <InView>
            <p className="rv text-lg text-text" style={step(0)}>
              {c.costs.body}
            </p>
            <ul className="build-list mt-8 space-y-4 border-t border-border pt-6">
              {c.costs.items.map((it, i) => (
                <li key={it} className="build-row flex gap-4 text-base text-muted" style={step(i + 1)}>
                  <Receipt className="build-icon mt-0.5 size-5 flex-none text-accent" aria-hidden="true" />
                  {it}
                </li>
              ))}
            </ul>
          </InView>
        </div>
      </section>

      {/* 5 · How we work */}
      <section className="border-t border-border py-[var(--space-tight)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <InView>
            <H2>{c.steps.heading}</H2>
          </InView>
          <InView as="ol" className="steps-track mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" threshold={0.4}>
            {c.steps.items.map((item, i) => (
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
              {c.steps.body}
            </p>
          </InView>
        </div>
      </section>

      {/* 6 · Proof: a real AI project */}
      <section className="border-t border-border py-[var(--space-tight)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <InView>
            <H2>{c.proof.heading}</H2>
          </InView>
          <InView as="article" className="mt-12 grid gap-10 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-14" threshold={0.2}>
            <div className="rv relative" style={step(0)}>
              <div aria-hidden="true" className="work-plane" />
              <div className="relative overflow-hidden rounded-3xl ring-1 ring-border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/projects/mediamigo/cover.webp"
                  alt={lang === "es" ? "El dispositivo de MediAmigo: la placa ESP32, sus botones y luces dentro de una caja armada con LEGO" : "The MediAmigo device: the ESP32 board, its buttons and lights inside a case built from LEGO"}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-[center_25%]"
                />
              </div>
            </div>
            <div>
              <p className="rv text-base font-semibold text-muted" style={step(1)}>
                {c.proof.meta}
              </p>
              <p className="rv mt-3 inline-flex rounded-full bg-accent px-3 py-1 text-xs font-semibold text-on-accent" style={step(1)}>
                {c.proof.award}
              </p>
              <h3 className="rv mt-3 text-[length:var(--text-h2)] leading-[1.1] tracking-[-0.02em]" style={step(1)}>
                {c.proof.name}
              </h3>
              <p className="rv mt-5 text-base text-muted" style={step(2)}>
                {c.proof.body}
              </p>
              <Link
                href={`/${lang}/work/mediamigo`}
                className="rv group mt-6 inline-flex min-h-12 items-center gap-2 font-semibold text-text underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent"
                style={step(3)}
              >
                {c.proof.link}
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </InView>
        </div>
      </section>

      {/* 7 · Care */}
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

      {/* 8 · Questions */}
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

      {/* 9 · Close */}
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
