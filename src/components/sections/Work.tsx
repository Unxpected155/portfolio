import type { CSSProperties } from "react";
import { Testimonial } from "@/components/ui/Testimonial";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { InView } from "@/components/motion/InView";
import { PhonePreview } from "@/components/ui/PhonePreview";
import { BeforeAfter, CyclingPhones, ScrollingSite } from "@/components/motion/WorkLive";
import type { Dictionary, Lang, WorkStory } from "@/content/types";
import { cn } from "@/lib/cn";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/** Screenshots per story: an optional browser view, then phones. */
const SHOTS: Record<WorkStory["key"], { browser?: string; phones: string[] }> = {
  alli: {
    browser: "/proyectos/alli/inicio-computadora.webp",
    phones: ["/proyectos/alli/inicio-celular.webp"],
  },
  dkolor: {
    browser: "/proyectos/dkolor/inicio-computadora.webp",
    phones: ["/proyectos/dkolor/antes-despues-celular.webp"],
  },
  finanzas: {
    phones: ["/proyectos/finanzas/movimientos-claro.webp", "/proyectos/finanzas/plan-claro.webp"],
  },
};

/**
 * "Proyectos" (order Alli, D'Kolor, finance app). The title stays in a left
 * column (sticky) while the stories pass on the right: the work first, on an
 * arena plane cut at the 45° roof angle, then the result in plain words. The
 * track record closes the column.
 */
export function Work({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const { work } = dict;

  return (
    <section id="work" className="scroll-mt-20 py-[var(--space-section)]">
      <div className="mx-auto grid max-w-[1200px] gap-16 px-6 lg:grid-cols-[4fr_8fr] lg:gap-16">
        {/* The title stays in its column while the stories pass on the right. */}
        <InView className="lg:sticky lg:top-32 lg:self-start">
          <p className="rv flex items-center gap-3 text-base font-semibold text-muted" style={step(0)}>
            <span aria-hidden="true" className="size-2 rotate-45 bg-accent" />
            {work.label}
          </p>
          <h2
            className="rv mt-4 text-[length:var(--text-h1)] leading-[1.06] tracking-[-0.03em]"
            style={step(1)}
          >
            {work.heading}
          </h2>
        </InView>

        <div className="min-w-0">
        <div className="space-y-[var(--space-tight)] overflow-x-clip lg:overflow-visible">
          {work.stories.map((story) => (
            <Story key={story.key} lang={lang} story={story} />
          ))}
        </div>

        <InView className="mt-[var(--space-tight)] border-t border-border pt-10">
          <div className="grid gap-4 text-base text-muted xl:grid-cols-2 xl:gap-12">
            {work.backing.map((line, i) => (
              <p key={line} className="rv flex gap-3" style={step(i)}>
                <span aria-hidden="true" className="mt-[0.6em] size-2 flex-none rotate-45 bg-accent" />
                {line}
              </p>
            ))}
          </div>
          <p className="rv mt-10 text-base" style={step(work.backing.length)}>
            <span className="text-muted">{dict.footer.techPrompt}</span>{" "}
            <Link
              href={`/${lang}/ingenieria`}
              className="group inline-flex min-h-12 items-center gap-2 font-semibold underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent"
            >
              {dict.footer.techLink}
              <ArrowRight className="size-4 transition-transform duration-200 ease-[var(--ease-out-expo)] group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </p>
        </InView>
        </div>
      </div>
    </section>
  );
}

function Story({ lang, story }: { lang: Lang; story: WorkStory }) {
  const shots = SHOTS[story.key];

  return (
    <InView as="article" className="grid gap-8 sm:gap-10" threshold={0.2}>
      <div className="rv relative" style={step(0)}>
        <div aria-hidden="true" className="work-plane" />
        <LiveShots lang={lang} storyKey={story.key} shots={shots} alts={story.alts} />
      </div>

      <div className="relative max-w-[34rem]">
        <p className="rv text-base font-semibold text-muted" style={step(1)}>
          {story.meta}
        </p>
        <h3
          className="rv mt-2 text-[length:var(--text-h2)] leading-[1.1] tracking-[-0.02em]"
          style={step(1)}
        >
          {story.name}
        </h3>
        <p className="rv mt-5 text-base text-muted" style={step(2)}>
          {story.body}
        </p>
        {story.testimonial ? (
          <Testimonial quote={story.testimonial.quote} author={story.testimonial.author} style={step(2)} />
        ) : null}
        {story.link ? (
          <a
            href={story.link.href}
            {...(story.link.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
            className="rv group mt-6 inline-flex min-h-12 items-center gap-2 font-bold text-text underline decoration-accent decoration-2 underline-offset-[6px] transition-colors duration-[120ms] hover:text-accent"
            style={step(3)}
          >
            {story.link.label}
            {story.link.external ? (
              <ArrowUpRight className="size-4 transition-transform duration-200 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            ) : (
              <ArrowRight className="size-4 transition-transform duration-200 ease-[var(--ease-out-expo)] group-hover:translate-x-1" aria-hidden="true" />
            )}
          </a>
        ) : null}
      </div>
    </InView>
  );
}

/** The live version of each story's picture (WorkLive). */
function LiveShots({
  lang,
  storyKey,
  shots,
  alts,
}: {
  lang: Lang;
  storyKey: WorkStory["key"];
  shots: { browser?: string; phones: string[] };
  alts: string[];
}) {
  if (storyKey === "alli") {
    return (
      <ScrollingSite
        lang={lang}
        strip="/proyectos/alli/recorrido-computadora.webp"
        frames={8}
        phone={shots.phones[0]}
        alts={[
          lang === "es"
            ? "Recorrido por el portafolio de Alli: su nombre, sus proyectos, sobre ella, sus servicios y su contacto"
            : "A walk through Alli's portfolio: her name, projects, about, services and contact",
          alts[1],
        ]}
      />
    );
  }
  if (storyKey === "dkolor") {
    return (
      <BeforeAfter
        lang={lang}
        before="/proyectos/dkolor/exterior-antes.webp"
        after="/proyectos/dkolor/exterior-despues.webp"
        phone={shots.phones[0]}
        alts={[
          lang === "es"
            ? "Fachada de una casa pintada por D'Kolor, antes y después, con un control para comparar"
            : "A house front painted by D'Kolor, before and after, with a control to compare",
          alts[1],
        ]}
      />
    );
  }
  return (
    <CyclingPhones
      lang={lang}
      sets={[
        ["/proyectos/finanzas/movimientos-claro.webp", "/proyectos/finanzas/inicio-claro.webp"],
        ["/proyectos/finanzas/plan-claro.webp", "/proyectos/finanzas/historia-claro.webp"],
      ]}
      alts={alts}
    />
  );
}

export function Shots({ shots, alts }: { shots: { browser?: string; phones: string[] }; alts: string[] }) {
  if (shots.browser) {
    return (
      <div className="relative pr-10 pb-10 sm:pr-16">
        <BrowserFrame src={shots.browser} alt={alts[0]} />
        <div className="absolute right-0 bottom-0 w-[34%] max-w-[11rem]">
          <PhonePreview src={shots.phones[0]} label={alts[1]} lang="es" size="sm" />
        </div>
      </div>
    );
  }
  return (
    <div className="relative flex items-end justify-center gap-4 sm:gap-6">
      {shots.phones.map((src, i) => (
        <div key={src} className={cn("w-[46%] max-w-[15rem]", i === 1 && "mb-10 sm:mb-14")}>
          <PhonePreview src={src} label={alts[i]} lang="es" size="sm" />
        </div>
      ))}
    </div>
  );
}

function BrowserFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="relative overflow-hidden rounded-xl bg-bg shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)] ring-1 ring-border">
      <div className="flex h-7 items-center gap-1.5 border-b border-border bg-surface px-3 sm:h-8" aria-hidden="true">
        <span className="size-2 rounded-full bg-border" />
        <span className="size-2 rounded-full bg-border" />
        <span className="size-2 rounded-full bg-border" />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" className="block aspect-[16/10] w-full object-cover object-top" />
    </figure>
  );
}
