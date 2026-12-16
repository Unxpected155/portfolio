import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/motion/Magnetic";
import { HeroHeadline } from "@/components/motion/HeroHeadline";
import { HeroLight } from "@/components/motion/HeroLight";
import type { Dictionary, Lang } from "@/content/types";
import { whatsappHref } from "@/lib/site";

/** Position in the entrance stagger (see `.enter` in globals.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * First screen on a night stage: the promise and the WhatsApp button over the
 * intro's curtains of light (HeroLight), which are the picture. The app lives in
 * Proyectos, where it is shown as a project. The navy plane behind the phone is the 45° roof
 * of the logo. The entrance is CSS only, so it runs before hydration and never
 * flashes; reduced motion shows everything at once.
 */
export function Hero({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const { hero } = dict;
  const wa = whatsappHref(lang);

  return (
    <section
      data-hero-night
      className="hero-night relative flex min-h-svh items-center overflow-hidden pt-[5.5rem] sm:pt-28"
    >
      {/* the intro's curtains of light, still alive behind the night hero */}
      <HeroLight className="hero-light pointer-events-none absolute inset-0 h-full w-full" />
      <div className="relative mx-auto w-full max-w-[1200px] px-6 pb-16 lg:pb-24">
        <div data-hero-text className="max-w-[38rem]">
          <HeroHeadline className="text-[2.25rem] leading-[1.04] tracking-[-0.03em] sm:text-[length:var(--text-display)] sm:leading-[1.02] sm:tracking-[-0.035em]">
            {hero.headline}
          </HeroHeadline>

          <p
            className="enter mt-4 max-w-[34ch] text-base text-muted sm:mt-6 sm:text-lg"
            style={step(1)}
          >
            {hero.subhead}
          </p>

          <div
            className="enter mt-6 flex flex-col items-start gap-x-6 gap-y-2 sm:mt-9 sm:flex-row"
            style={step(2)}
          >
            {/* The reassurance hugs the button it calms. */}
            <div>
              <Magnetic strength={0.18}>
                <Button href={wa} external={wa.startsWith("http")} id="hero-cta" dataPrimaryCta>
                  <WhatsAppIcon className="size-5" />
                  {hero.cta}
                </Button>
              </Magnetic>
              <p className="mt-2 max-w-[36ch] text-base text-muted">{hero.reassurance}</p>
            </div>
            <a
              href="#servicios"
              className="group inline-flex min-h-12 shrink-0 items-center whitespace-nowrap gap-2 font-bold text-text underline decoration-accent decoration-2 underline-offset-[6px] transition-colors duration-[120ms] hover:text-accent sm:min-h-14"
            >
              {hero.secondary}
              <ArrowRight
                className="size-4 transition-transform duration-200 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          <p
            className="enter mt-5 flex items-center gap-3 text-base font-bold text-text sm:mt-10"
            style={step(3)}
          >
            <span aria-hidden="true" className="size-2.5 flex-none rotate-45 bg-accent" />
            {hero.proof}
          </p>
        </div>
      </div>
    </section>
  );
}
