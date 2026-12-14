import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { InView } from "@/components/motion/InView";
import { InviteHeading } from "@/components/motion/InviteHeading";
import { Magnetic } from "@/components/motion/Magnetic";
import { BeforeAfter, ScrollingSite } from "@/components/motion/WorkLive";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { Lang } from "@/content/types";
import type { WebServiceCopy } from "@/content/services/pagina-web";
import { whatsappHref } from "@/lib/site";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="rv text-[length:var(--text-h1)] leading-[1.06] tracking-[-0.03em]" style={step(0)}>
      {children}
    </h2>
  );
}

/**
 * "Página web para tu negocio": the client's problem first, the contrast with
 * today, what they get (as outcomes), the real proof (Alli, D'Kolor), how we
 * work, the questions, and the closing "Hablemos". One action throughout:
 * WhatsApp. Copy lives in content/services/pagina-web.ts (brand doc 93).
 */
export function WebServicePage({ lang, c, back }: { lang: Lang; c: WebServiceCopy; back: string }) {
  const wa = whatsappHref(lang);
  const waExternal = wa.startsWith("http");
  const cta = c.close.heading.replace(/\.$/, "");

  return (
    <>
      {/* 1 · The problem and the promise */}
      <section className="flex min-h-[88svh] items-center pt-24 pb-16 sm:pt-28">
        <div className="mx-auto w-full max-w-[1200px] px-6">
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
            className="enter mt-6 font-display text-[length:var(--text-h2)] font-semibold leading-[1.15] text-text"
            style={step(2)}
          >
            {c.pain}
          </p>
          <p className="enter mt-4 max-w-[46ch] text-base text-muted sm:text-lg" style={step(3)}>
            {c.lead}
          </p>
          <div className="enter mt-8" style={step(4)}>
            <Magnetic strength={0.18}>
              <Button href={wa} external={waExternal} dataPrimaryCta>
                <WhatsAppIcon className="size-5" />
                {cta}
              </Button>
            </Magnetic>
            <p className="mt-3 max-w-[44ch] text-base text-muted">{c.reassurance}</p>
          </div>
        </div>
      </section>

      {/* 2 · The contrast: what a customer finds today */}
      <section className="border-t border-border py-[var(--space-section)]">
        <InView className="mx-auto max-w-[1200px] px-6">
          <h2
            className="rv max-w-[20ch] text-[length:var(--text-h1)] leading-[1.08] tracking-[-0.03em]"
            style={step(0)}
          >
            {c.contrast.heading}
          </h2>
          <p className="rv mt-6 max-w-[52ch] text-base text-muted sm:text-lg" style={step(1)}>
            {c.contrast.body}
          </p>
        </InView>
      </section>

      {/* 3 · What you get, as outcomes; the options below a quiet rule */}
      <section className="border-t border-border py-[var(--space-section)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <InView>
            <H2>{c.get.heading}</H2>
          </InView>
          <InView as="ul" className="mt-12 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {c.get.items.map((item, i) => (
              <li key={item.title} className="rv flex gap-4" style={step(i)}>
                <span aria-hidden="true" className="mt-[0.55em] size-2 flex-none rotate-45 bg-accent" />
                <span>
                  <span className="block text-lg font-semibold text-text">{item.title}</span>
                  <span className="mt-1 block text-base text-muted">{item.body}</span>
                </span>
              </li>
            ))}
          </InView>
          <InView className="mt-14 border-t border-border pt-10">
            <p className="rv text-sm font-semibold tracking-[0.08em] text-muted uppercase" style={step(0)}>
              {c.get.optionalLabel}
            </p>
            <ul className="mt-6 grid gap-6 lg:grid-cols-3">
              {c.get.optional.map((item, i) => (
                <li key={item.title} className="rv flex gap-3" style={step(i + 1)}>
                  <Plus className="mt-1 size-4 flex-none text-accent" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold text-text">{item.title}</span>
                    <span className="mt-1 block text-base text-muted">{item.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </InView>
        </div>
      </section>

      {/* 4 · Proof: real clients, live */}
      <section className="border-t border-border py-[var(--space-section)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <InView>
            <H2>{c.proof.heading}</H2>
          </InView>
          <div className="mt-14 space-y-[var(--space-tight)]">
            <Proof
              shot={
                <ScrollingSite
                  lang={lang}
                  strip="/proyectos/alli/recorrido-computadora.webp"
                  frames={8}
                  phone="/proyectos/alli/inicio-celular.webp"
                  alts={[
                    lang === "es"
                      ? "Recorrido por el portafolio de Alli: su nombre, sus proyectos, sobre ella, sus servicios y su contacto"
                      : "A walk through Alli's portfolio: her name, projects, about, services and contact",
                    lang === "es"
                      ? "El portafolio de Alli en el celular, con los botones para ver proyectos y escribirle"
                      : "Alli's portfolio on a phone, with the buttons to see projects and message her",
                  ]}
                />
              }
              meta={c.proof.alli.meta}
              name={c.proof.alli.name}
              body={c.proof.alli.body}
              link={{ href: "https://allidisgraf.com", label: c.proof.alli.link, external: true }}
            />
            <Proof
              shot={
                <BeforeAfter
                  lang={lang}
                  before="/proyectos/dkolor/exterior-antes.webp"
                  after="/proyectos/dkolor/exterior-despues.webp"
                  phone="/proyectos/dkolor/antes-despues-celular.webp"
                  alts={[
                    lang === "es"
                      ? "Fachada de una casa pintada por D'Kolor, antes y después, con un control para comparar"
                      : "A house front painted by D'Kolor, before and after, with a control to compare",
                    lang === "es" ? "Comparador de antes y después en el celular" : "Before and after comparison on a phone",
                  ]}
                />
              }
              meta={c.proof.dkolor.meta}
              name={c.proof.dkolor.name}
              body={c.proof.dkolor.body}
              link={{ href: `/${lang}/work/dkolor`, label: c.proof.dkolor.link }}
            />
          </div>
        </div>
      </section>

      {/* 5 · How we work */}
      <section className="border-t border-border py-[var(--space-section)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <InView>
            <H2>{c.steps.heading}</H2>
          </InView>
          <InView as="ol" className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.items.map((item, i) => (
              <li key={item.title} className="rv" style={step(i)}>
                <span className="text-sm font-semibold tabular-nums text-muted" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-3 block h-px w-full bg-border" aria-hidden="true" />
                <span className="mt-5 block text-lg font-semibold text-text">{item.title}</span>
                <span className="mt-2 block text-base text-muted">{item.body}</span>
              </li>
            ))}
          </InView>
          <InView>
            <p className="rv mt-12 flex max-w-[52ch] gap-3 text-base text-muted" style={step(0)}>
              <span aria-hidden="true" className="mt-[0.55em] size-2 flex-none rotate-45 bg-accent" />
              {c.steps.capacity}
            </p>
          </InView>
        </div>
      </section>

      {/* 6 · Questions */}
      <section className="border-t border-border py-[var(--space-section)]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-6 lg:grid-cols-[4fr_8fr] lg:gap-16">
          <InView className="lg:sticky lg:top-32 lg:self-start">
            <H2>{c.faq.heading}</H2>
          </InView>
          <div className="border-t border-border">
            {c.faq.items.map((item, i) => (
              <details key={item.q} className="faq group border-b border-border">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-text">
                  {item.q}
                  <Plus
                    className="size-5 flex-none text-accent transition-transform duration-300 ease-[var(--ease-out-expo)] group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-[60ch] pb-6 text-base text-muted">
                  {item.a}
                  {i === c.faq.items.length - 1 ? (
                    <>
                      {" "}
                      <Link
                        href={`/${lang}/servicios/sistema-a-la-medida`}
                        className="inline-flex items-center gap-1 font-semibold text-text underline decoration-accent decoration-2 underline-offset-[5px]"
                      >
                        {lang === "es" ? "Ver Sistema a la medida" : "See A custom system"}
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </>
                  ) : null}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7 · Close */}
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

function Proof({
  shot,
  meta,
  name,
  body,
  link,
}: {
  shot: ReactNode;
  meta: string;
  name: string;
  body: string;
  link: { href: string; label: string; external?: boolean };
}) {
  return (
    <InView as="article" className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-14" threshold={0.2}>
      <div className="rv relative" style={step(0)}>
        <div aria-hidden="true" className="work-plane" />
        {shot}
      </div>
      <div className="relative">
        <p className="rv text-base font-semibold text-muted" style={step(1)}>
          {meta}
        </p>
        <h3 className="rv mt-2 text-[length:var(--text-h2)] leading-[1.1] tracking-[-0.02em]" style={step(1)}>
          {name}
        </h3>
        <p className="rv mt-5 text-base text-muted" style={step(2)}>
          {body}
        </p>
        <a
          href={link.href}
          {...(link.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
          className="rv group mt-6 inline-flex min-h-12 items-center gap-2 font-semibold text-text underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent"
          style={step(3)}
        >
          {link.label}
          {link.external ? (
            <ArrowUpRight className="size-4" aria-hidden="true" />
          ) : (
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          )}
        </a>
      </div>
    </InView>
  );
}
