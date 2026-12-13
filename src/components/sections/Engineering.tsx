import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { Download, Mail } from "lucide-react";
import { InView } from "@/components/motion/InView";
import { CodeLab } from "@/components/sections/CodeLab";
import { MethodCore } from "@/components/motion/MethodCore";
import { NoteMore } from "@/components/ui/NoteMore";
import { LadderJourney } from "@/components/motion/LadderJourney";
import { Button } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import type { Dictionary, Lang } from "@/content/types";
import { site } from "@/lib/site";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/** Section label with the grana diamond, as on the home page. */
function Label({
  children,
  onNavy = false,
}: {
  children: ReactNode;
  onNavy?: boolean;
}) {
  return (
    <p
      className={`rv flex items-center gap-3 text-base font-semibold ${onNavy ? "text-cream/80" : "text-muted"}`}
      style={step(0)}
    >
      <span
        aria-hidden="true"
        className={`size-2 rotate-45 ${onNavy ? "bg-grana-light" : "bg-accent"}`}
      />
      {children}
    </p>
  );
}

function Heading({ children }: { children: ReactNode }) {
  return (
    <h2
      className="rv mt-4 text-[length:var(--text-h1)] leading-[1.06] tracking-[-0.03em]"
      style={step(1)}
    >
      {children}
    </h2>
  );
}

/**
 * /ingenieria (section 7/8): the page for recruiters and engineers. Same Grana
 * identity as the home page, denser content. Opens with who I am and the CV,
 * then the Lab (vulnerable vs fixed code) as the hands-on proof, projects, engineering notes, experience,
 * tools, and a contact without WhatsApp.
 */
export function Engineering({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const e = dict.engineering;

  return (
    <>
      {/* 1 · Resumen y CV */}
      <section className="overflow-x-clip pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-36">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-8">
          <InView threshold={0.1}>
            <Label>{e.label}</Label>
            <h1
              className="rv mt-5 max-w-[16ch] text-[length:var(--text-h1)] leading-[1.04] tracking-[-0.035em] lg:text-[3.5rem]"
              style={step(1)}
            >
              {e.heading}
            </h1>
            <p
              className="rv mt-8 max-w-[52ch] text-lg leading-relaxed text-muted lg:text-xl"
              style={step(2)}
            >
              {e.summary}
            </p>

            <div
              className="rv mt-10 flex flex-wrap items-center gap-3"
              style={step(3)}
            >
              <Button href={site.cv[lang]} download>
                <Download className="size-5" aria-hidden="true" />
                {e.cv}
              </Button>
              <Button href={site.social.linkedin} external variant="secondary">
                <LinkedinIcon className="size-5" />
                LinkedIn
              </Button>
              {site.githubEnabled ? (
                <Button href={site.social.github} external variant="secondary">
                  <GithubIcon className="size-5" />
                  GitHub
                </Button>
              ) : null}
            </div>
            <p className="rv mt-3 text-sm text-muted" style={step(3)}>
              {e.cvNote}
            </p>

            <ul
              className="rv mt-12 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:flex-wrap sm:gap-x-8"
              style={step(4)}
            >
              {e.facts.map((fact) => (
                <li
                  key={fact}
                  className="flex items-center gap-3 text-lg font-semibold"
                >
                  <span
                    aria-hidden="true"
                    className="size-2 rotate-45 bg-accent"
                  />
                  {fact}
                </li>
              ))}
            </ul>
          </InView>
          {/* How I work with AI, as an object: hover (or tap) opens the five layers of the method. */}
          <MethodCore lang={lang} />
        </div>
      </section>

      {/* 2 · Lab */}
      <section id="lab" className="border-t border-border scroll-mt-20 py-24 sm:py-32">
        <div className="mx-auto max-w-[1200px] px-6">
          <InView>
            <Label>{e.codeLab.label}</Label>
            <Heading>{e.codeLab.heading}</Heading>
            <p
              className="rv mt-6 max-w-[56ch] text-xl leading-relaxed text-muted"
              style={step(2)}
            >
              {e.codeLab.intro}
            </p>
          </InView>
          <div className="mt-14">
            <CodeLab copy={e.codeLab} />
          </div>
        </div>
      </section>

      {/* 3 · Proyectos */}
      <section id="proyectos" className="scroll-mt-20 py-24 sm:py-32">
        <div className="mx-auto max-w-[1200px] px-6">
          <InView>
            <Label>{e.projectsLabel}</Label>
            <Heading>{e.projectsHeading}</Heading>
          </InView>
          <ol className="mt-14 border-t border-border">
            {e.projects.map((p) => (
              <InView
                as="li"
                key={p.name}
                threshold={0.2}
                className="grid gap-4 border-b border-border py-10 lg:grid-cols-[4fr_8fr] lg:gap-12"
              >
                <div className="rv" style={step(0)}>
                  <h3 className="text-[length:var(--text-h2)] leading-tight tracking-[-0.02em]">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-base text-muted">{p.meta}</p>
                  {p.award ? (
                    <p className="mt-4 inline-flex items-center gap-2 rounded-md bg-accent-soft px-3 py-1.5 text-sm font-semibold text-accent">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rotate-45 bg-accent"
                      />
                      {p.award}
                    </p>
                  ) : null}
                </div>
                <div className="rv" style={step(1)}>
                  <p className="max-w-[62ch] text-lg leading-relaxed">
                    {p.body}
                  </p>
                  <p className="mt-4 text-base text-muted">{p.tags}</p>
                  {p.link ? (
                    <Link
                      href={p.link.href}
                      className="mt-5 inline-flex min-h-12 items-center gap-2 text-base font-bold underline decoration-accent decoration-2 underline-offset-[6px] transition-colors duration-[120ms] hover:text-accent"
                    >
                      {p.link.label}
                      <span aria-hidden="true">→</span>
                    </Link>
                  ) : null}
                </div>
              </InView>
            ))}
          </ol>
        </div>
      </section>

      {/* 4 · Notas de ingeniería */}
      <section id="notas" className="border-t border-border scroll-mt-20 py-16 sm:py-32">
        <div className="mx-auto max-w-[1200px] px-6">
          <InView>
            <Label>{e.notesLabel}</Label>
            <Heading>{e.notesHeading}</Heading>
            <p
              className="rv mt-6 max-w-[56ch] text-xl leading-relaxed text-muted"
              style={step(2)}
            >
              {e.notesIntro}
            </p>
          </InView>
          <ol className="mt-10 grid gap-x-14 sm:mt-14 lg:grid-cols-2">
            {e.notes.map((note, i) => (
              <InView
                as="li"
                key={note.title}
                threshold={0.2}
                className="border-t border-text/20 py-7 sm:py-10"
              >
                <div className="rv flex items-baseline gap-4" style={step(0)}>
                  <span className="font-display text-[1.5rem] leading-none font-semibold tracking-[-0.03em] text-accent sm:text-[2rem]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[length:var(--text-h3)] leading-snug">
                    {note.title}
                  </h3>
                </div>
                <div className="rv mt-4 space-y-4 sm:mt-6" style={step(1)}>
                  <dl>
                    <dt className="text-sm font-bold uppercase tracking-[0.06em] text-muted">
                      {e.noteTerms.problem}
                    </dt>
                    <dd className="mt-1 text-base leading-relaxed sm:text-lg">
                      {note.problem}
                    </dd>
                  </dl>
                  <NoteMore label={e.noteMore}>
                    <dl className="space-y-4">
                      {(
                        [
                          [e.noteTerms.solution, note.solution],
                          [e.noteTerms.check, note.check],
                        ] as const
                      ).map(([term, text]) => (
                        <div key={term}>
                          <dt className="text-sm font-bold uppercase tracking-[0.06em] text-muted">
                            {term}
                          </dt>
                          <dd className="mt-1 text-base leading-relaxed sm:text-lg">
                            {text}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </NoteMore>
                </div>
              </InView>
            ))}
          </ol>
        </div>
      </section>

      {/* 5 · Experiencia: a line of light climbs the ladder (LadderJourney) */}
      <section className="border-t border-border text-cream">
        <div className="mx-auto max-w-[1200px] px-6 pt-24 sm:pt-32 lg:pt-0">
          <LadderJourney
            steps={e.milestones.length - 1}
            years={[...e.milestones].reverse().map((m) => m.year)}
            intro={
              <InView>
                <Label onNavy>{e.experienceLabel}</Label>
                <Heading>{e.experienceHeading}</Heading>
              </InView>
            }
          >
            {/* Phones read the timeline downward, oldest first; the desktop ladder climbs to the newest. */}
            <ol className="relative flex flex-col-reverse lg:block">
              {e.milestones.map((m, i) => {
                const fromBottom = e.milestones.length - 1 - i;
                return (
                  <li
                    key={`${m.year}-${m.title}`}
                    className="ladder-step relative grid grid-cols-[auto_1fr] gap-x-5 pb-10 first:pb-0 sm:gap-x-7 lg:pb-0"
                    style={{ "--n": fromBottom } as CSSProperties}
                  >
                    <div className="flex w-16 flex-col items-center sm:w-20">
                      <span className="ladder-yr font-display text-[1.75rem] leading-none font-semibold tracking-[-0.02em] sm:text-[2rem]">
                        {m.year}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`ladder-mark mt-3 size-3 rotate-45 ${m.award ? "ladder-award" : ""}`}
                      />
                      {/* the line runs down to the next (newer) step; the newest closes the column */}
                      {i > 0 ? (
                        <span
                          aria-hidden="true"
                          className="ladder-conn mt-3 w-px flex-1 lg:hidden"
                        />
                      ) : null}
                    </div>
                    <div className="ladder-body max-w-[26rem] pt-0.5">
                      {m.award ? (
                        <p className="mb-1 text-sm font-bold uppercase tracking-[0.06em] text-grana-light">
                          {e.awardLabel}
                        </p>
                      ) : null}
                      <h3 className="text-xl leading-snug font-semibold">
                        {m.title}
                      </h3>
                      <p className="mt-1 text-base text-cream/75">{m.org}</p>
                      {m.detail ? (
                        <p className="mt-2 text-base leading-relaxed text-cream/90">
                          {m.detail}
                        </p>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ol>
          </LadderJourney>
          <InView className="pt-16 pb-24 sm:pb-32 lg:pt-12" threshold={0.2}>
            <div className="rv" style={step(0)}>
              <h3 className="text-sm font-bold uppercase tracking-[0.06em] text-cream/75">
                {e.languages.label}
              </h3>
              <p className="mt-3 text-lg leading-snug">{e.languages.value}</p>
            </div>
          </InView>
        </div>
      </section>

      {/* 6 · Herramientas */}
      <section className="border-t border-border py-24 sm:py-32">
        <div className="mx-auto max-w-[1200px] px-6">
          <InView>
            <Label>{e.toolsLabel}</Label>
            <Heading>{e.toolsHeading}</Heading>
          </InView>
          <dl className="mt-14 border-t border-text/20">
            {e.tools.map((group, i) => (
              <InView
                key={group.title}
                threshold={0.2}
                className="grid gap-2 border-b border-text/20 py-6 lg:grid-cols-[4fr_8fr] lg:gap-12"
              >
                <dt
                  className="rv flex items-center gap-3 text-lg font-semibold"
                  style={step(0)}
                >
                  {group.accent ? (
                    <span
                      aria-hidden="true"
                      className="size-2 rotate-45 bg-accent"
                    />
                  ) : null}
                  {group.title}
                </dt>
                <dd
                  className="rv text-lg leading-relaxed text-muted"
                  style={step(Math.min(i, 1))}
                >
                  {group.items}
                </dd>
              </InView>
            ))}
          </dl>
        </div>
      </section>

      {/* 7 · Contacto (sin WhatsApp) */}
      <section className="border-t border-border py-24 text-cream sm:py-32">
        <InView className="mx-auto max-w-[1200px] px-6">
          <Label onNavy>{e.label}</Label>
          <h2
            className="rv mt-4 text-[length:var(--text-h1)] leading-[1.06] tracking-[-0.03em] text-cream"
            style={step(1)}
          >
            {e.contactHeading}
          </h2>
          <p
            className="rv mt-6 max-w-[52ch] text-xl leading-relaxed"
            style={step(2)}
          >
            {e.contactBody}
          </p>
          <div className="rv mt-10 flex flex-wrap gap-3" style={step(3)}>
            <Button
              href={`mailto:${site.email}`}
              className="bg-grana text-cream hover:bg-[#a0172b]"
            >
              <Mail className="size-5" aria-hidden="true" />
              {e.contactEmail}
            </Button>
            <Button href={site.social.linkedin} external variant="onNavy">
              <LinkedinIcon className="size-5" />
              LinkedIn
            </Button>
            {site.githubEnabled ? (
              <Button href={site.social.github} external variant="onNavy">
                <GithubIcon className="size-5" />
                GitHub
              </Button>
            ) : null}
          </div>
          <p className="rv mt-5 text-base text-cream/80" style={step(3)}>
            {site.email}
          </p>
        </InView>
      </section>
    </>
  );
}
