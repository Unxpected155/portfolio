import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import type { Project } from "@/content/projects";
import type { Dictionary, Lang } from "@/content/types";
import { InView } from "@/components/motion/InView";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Shots } from "@/components/sections/Work";
import { site, whatsappHref } from "@/lib/site";
import { MediAmigoFlow } from "./MediAmigoFlow";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

function Label({ children, onNavy = false }: { children: ReactNode; onNavy?: boolean }) {
  return (
    <h2
      className={`rv flex items-center gap-3 text-base font-semibold [font-family:var(--font-body)] ${onNavy ? "text-cream/80" : "text-muted"}`}
      style={step(0)}
    >
      <span aria-hidden="true" className={`size-2 rotate-45 ${onNavy ? "bg-grana-light" : "bg-accent"}`} />
      {children}
    </h2>
  );
}

/**
 * Project page (section 8/8). One Grana template, two voices:
 * - owner (D'Kolor): business owners from the home page. The finished site
 *   first, the story in three plain blocks, the technical side folded away,
 *   and WhatsApp to close.
 * - tech (MediAmigo, QuitSmoke): recruiters and engineers from /ingenieria.
 *   The challenge, my real part in the team, what I learned, what it does.
 */
export function CaseStudyView({
  project,
  lang,
  dict,
}: {
  project: Project;
  lang: Lang;
  dict: Dictionary;
}) {
  const cs = project.caseStudy;
  if (!cs) return null;
  const t = project.i18n[lang];
  const c = cs.i18n[lang];
  const copy = dict.caseStudy;
  const owner = cs.voice === "owner";
  const backHref = owner ? `/${lang}#work` : `/${lang}/ingenieria#proyectos`;
  const backLabel = owner ? copy.back : copy.backEngineering;

  return (
    <article>
      {/* Opening */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
        <InView className="mx-auto max-w-[1200px] px-6">
          <Link
            href={backHref}
            className="rv inline-flex min-h-11 items-center gap-2 text-base font-semibold text-muted transition-colors hover:text-text"
            style={step(0)}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {backLabel}
          </Link>
          <h1
            className="rv mt-8 text-[length:var(--text-display)] leading-[1.02] tracking-[-0.035em]"
            style={step(1)}
          >
            {project.name}
          </h1>
          <p className="rv mt-6 max-w-[60ch] text-xl text-muted text-pretty" style={step(2)}>
            {c.summary}
          </p>

          <dl
            className="rv mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-8 sm:flex sm:flex-wrap sm:gap-x-14"
            style={step(3)}
          >
            <Meta term={copy.year}>{project.year}</Meta>
            <Meta term={copy.role}>{t.role}</Meta>
            {t.award ? (
              <Meta term={copy.recognition}>
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="size-2 rotate-45 bg-accent" />
                  {t.award}
                </span>
              </Meta>
            ) : null}
            {!owner && project.links.repo && site.githubEnabled ? (
              <Meta term={copy.repo}>
                <span className="flex flex-wrap gap-x-5 gap-y-1">
                  <RepoLink href={project.links.repo} label={project.links.repoBackend ? "Frontend" : "GitHub"} />
                  {project.links.repoBackend ? (
                    <RepoLink href={project.links.repoBackend} label="Backend" />
                  ) : null}
                </span>
              </Meta>
            ) : null}
          </dl>
        </InView>
      </section>

      {owner ? (
        <OwnerBody project={project} lang={lang} dict={dict} />
      ) : (
        <TechBody project={project} lang={lang} dict={dict} />
      )}
    </article>
  );
}

function Meta({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-sm font-semibold text-muted">{term}</dt>
      <dd className="mt-1.5 text-base text-text">{children}</dd>
    </div>
  );
}

function RepoLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex items-center gap-1.5 font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
    >
      <GithubIcon className="size-4" />
      {label}
    </a>
  );
}

/** Editorial rows: a short title on the left, the text on the right. */
function Rows({ items, level = 3 }: { items: { title: string; body: string }[]; level?: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <InView as="ol" className="mt-12 border-t border-border">
      {items.map((item, i) => (
        <li
          key={item.title}
          className="rv grid gap-3 border-b border-border py-8 lg:grid-cols-[4fr_8fr] lg:gap-12 lg:py-10"
          style={step(i)}
        >
          <H className="flex items-baseline gap-4 text-2xl leading-tight tracking-[-0.015em]">
            <span aria-hidden="true" className="font-display text-xl text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            {item.title}
          </H>
          <p className="max-w-[60ch] text-lg text-muted text-pretty">{item.body}</p>
        </li>
      ))}
    </InView>
  );
}

function Features({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
      {items.map((f) => (
        <li key={f.title}>
          <h3 className="flex items-center gap-3 text-lg leading-snug">
            <span aria-hidden="true" className="size-1.5 shrink-0 rotate-45 bg-accent" />
            {f.title}
          </h3>
          <p className="mt-2 max-w-[48ch] text-base text-muted">{f.body}</p>
        </li>
      ))}
    </ul>
  );
}

function Gallery({ project, lang, label }: { project: Project; lang: Lang; label: string }) {
  const images = project.caseStudy?.images ?? [];
  if (images.length === 0) return null;
  return (
    <section className="pb-24 sm:pb-32">
      <InView className="mx-auto max-w-[1200px] px-6">
        <Label>{label}</Label>
        <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-4">
          {images.map((img, i) => (
            <div
              key={img.src}
              className="rv relative aspect-[4/3] overflow-hidden rounded-lg bg-surface"
              style={step(i + 1)}
            >
              <Image
                src={img.src}
                alt={img.alt[lang]}
                fill
                sizes="(max-width: 640px) 100vw, 400px"
                style={img.position ? { objectPosition: img.position } : undefined}
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </InView>
    </section>
  );
}

function OwnerBody({ project, lang, dict }: { project: Project; lang: Lang; dict: Dictionary }) {
  const cs = project.caseStudy!;
  const c = cs.i18n[lang];
  const copy = dict.caseStudy;

  return (
    <>
      {cs.showcase ? (
        <section className="border-t border-border overflow-x-clip py-16 sm:py-24">
          <InView className="mx-auto max-w-[1000px] px-6">
            <div className="rv" style={step(0)}>
              <Shots
                shots={{ browser: cs.showcase.browser, phones: cs.showcase.phones }}
                alts={cs.showcase.alt[lang]}
              />
            </div>
          </InView>
        </section>
      ) : null}

      {c.story ? (
        <section className="border-t border-border py-24 sm:py-32">
          <div className="mx-auto max-w-[1200px] px-6">
            <Rows items={c.story} level={2} />
          </div>
        </section>
      ) : null}

      <Gallery project={project} lang={lang} label={cs.galleryLabel?.[lang] ?? copy.gallery} />

      <section className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-[1200px] px-6">
          <details className="group rounded-lg border border-border">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              <h2 className="flex items-center gap-3 text-lg font-semibold [font-family:var(--font-body)]">
                <span aria-hidden="true" className="size-2 rotate-45 bg-accent" />
                {copy.techDetails}
              </h2>
              <span
                aria-hidden="true"
                className="text-2xl leading-none text-muted transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <div className="border-t border-border px-6 py-8">
              <Features items={c.features} />
              <p className="mt-10 text-base text-muted">
                <span className="font-semibold text-text">{copy.stack}:</span> {project.tags.join(" · ")}
              </p>
            </div>
          </details>
        </div>
      </section>

      <section className="border-t border-border py-24 text-cream sm:py-32">
        <InView className="mx-auto max-w-[1200px] px-6">
          <h2
            className="rv max-w-[18ch] text-[length:var(--text-h1)] leading-[1.06] tracking-[-0.03em] text-cream"
            style={step(0)}
          >
            {copy.ctaHeading}
          </h2>
          <p className="rv mt-6 max-w-[52ch] text-xl text-cream/85" style={step(1)}>
            {copy.ctaBody}
          </p>
          <div className="rv mt-10" style={step(2)}>
            <Button href={whatsappHref(lang)} dataPrimaryCta external>
              <WhatsAppIcon className="size-5" />
              {copy.ctaButton}
            </Button>
            <p className="mt-4 text-base text-cream/75">{dict.hero.reassurance}</p>
          </div>
        </InView>
      </section>
    </>
  );
}

function TechBody({ project, lang, dict }: { project: Project; lang: Lang; dict: Dictionary }) {
  const cs = project.caseStudy!;
  const c = cs.i18n[lang];
  const copy = dict.caseStudy;

  return (
    <>
      <section className="pb-24 sm:pb-32">
        <InView className="mx-auto grid max-w-[1200px] items-start gap-8 px-6 lg:grid-cols-[4fr_8fr] lg:gap-12">
          <Label>{copy.challenge}</Label>
          <div className="space-y-5">
            {c.challenge.map((p, i) => (
              <p key={i} className="rv max-w-[62ch] text-lg text-muted text-pretty" style={step(i + 1)}>
                {p}
              </p>
            ))}
          </div>
        </InView>
      </section>

      {c.myRole || c.learned ? (
        <section className="border-t border-border py-24 sm:py-32">
          <InView className="mx-auto grid max-w-[1200px] gap-14 px-6 lg:grid-cols-2 lg:gap-16">
            {c.myRole ? (
              <div className="rv" style={step(0)}>
                <h2 className="flex items-center gap-3 text-[length:var(--text-h3)] leading-tight tracking-[-0.02em]">
                  <span aria-hidden="true" className="size-2.5 rotate-45 bg-accent" />
                  {copy.myRole}
                </h2>
                <p className="mt-5 max-w-[52ch] text-lg text-text text-pretty">{c.myRole}</p>
              </div>
            ) : null}
            {c.learned ? (
              <div className="rv" style={step(1)}>
                <h2 className="flex items-center gap-3 text-[length:var(--text-h3)] leading-tight tracking-[-0.02em]">
                  <span aria-hidden="true" className="size-2.5 rotate-45 border-2 border-text" />
                  {copy.learned}
                </h2>
                <p className="mt-5 max-w-[52ch] text-lg text-text text-pretty">{c.learned}</p>
              </div>
            ) : null}
          </InView>
        </section>
      ) : null}

      {cs.flow === "mediamigo" ? (
        <section className="border-t border-border py-24 sm:py-32">
          <InView className="mx-auto max-w-[1200px] px-6">
            <Label>{copy.howItWorks}</Label>
            <p className="rv mt-4 max-w-[55ch] text-lg text-muted" style={step(1)}>
              {copy.flowNote}
            </p>
            <div className="rv mt-10" style={step(2)}>
              <MediAmigoFlow lang={lang} />
            </div>
          </InView>
        </section>
      ) : null}

      <section className={cs.flow ? "pb-24 sm:pb-32" : "py-24 sm:py-32"}>
        <InView className="mx-auto max-w-[1200px] px-6">
          <Label>{copy.features}</Label>
          <div className="rv mt-10" style={step(1)}>
            <Features items={c.features} />
          </div>
          <p className="rv mt-12 border-t border-border pt-8 text-base text-muted" style={step(2)}>
            <span className="font-semibold text-text">{copy.stack}:</span> {project.tags.join(" · ")}
          </p>
        </InView>
      </section>

      <Gallery project={project} lang={lang} label={copy.gallery} />

      <section className="border-t border-border py-20 text-cream sm:py-24">
        <InView className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="rv max-w-[30ch] text-2xl leading-snug text-cream" style={step(0)}>
            {copy.techClose}
          </p>
          <div className="rv flex flex-wrap gap-4" style={step(1)}>
            <Button href={`mailto:${site.email}`} variant="onNavy">
              <Mail className="size-5" aria-hidden="true" />
              {copy.writeMe}
            </Button>
            <Button href={site.social.linkedin} variant="onNavy" external>
              <LinkedinIcon className="size-5" />
              LinkedIn
            </Button>
          </div>
        </InView>
        <div className="mx-auto mt-10 max-w-[1200px] px-6">
          <Link
            href={`/${lang}/ingenieria#proyectos`}
            className="inline-flex min-h-11 items-center gap-2 text-base font-semibold text-cream/85 underline decoration-grana-light decoration-2 underline-offset-4 hover:text-cream"
          >
            {copy.backEngineering}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
