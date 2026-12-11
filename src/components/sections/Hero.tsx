import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/motion/Magnetic";
import { LivePhone } from "@/components/motion/LivePhone";
import { HeroHeadline } from "@/components/motion/HeroHeadline";
import type { Dictionary, Lang } from "@/content/types";
import { whatsappHref } from "@/lib/site";

/** Position in the entrance stagger (see `.enter` in globals.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * First screen (option "B refinada"): the promise and the WhatsApp button on the
 * left, real work on the right. The navy plane behind the phone is the 45° roof
 * of the logo. The entrance is CSS only, so it runs before hydration and never
 * flashes; reduced motion shows everything at once.
 */
export function Hero({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const { hero } = dict;
  const wa = whatsappHref(lang);

  return (
    <section className="relative overflow-hidden pt-[5.5rem] sm:pt-28 lg:flex lg:min-h-svh lg:items-center">
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-10 px-6 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-24">
        <div data-hero-text className="max-w-[38rem]">
          <HeroHeadline className="text-[2.5rem] leading-[1.04] tracking-[-0.03em] sm:text-[length:var(--text-display)] sm:leading-[1.02] sm:tracking-[-0.035em]">
            {hero.headline}
          </HeroHeadline>

          <p
            className="enter mt-4 max-w-[34ch] text-lg text-muted sm:mt-6 sm:text-xl"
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
              <p className="mt-2 text-base text-muted">{hero.reassurance}</p>
            </div>
            <a
              href="#work"
              className="group inline-flex min-h-12 items-center gap-2 font-bold text-text underline decoration-accent decoration-2 underline-offset-[6px] transition-colors duration-[120ms] hover:text-accent sm:min-h-14"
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

        <div className="enter relative mx-auto w-full max-w-[24rem] lg:max-w-[26rem]" style={step(4)}>
          {/* A square clipped on its diagonal: the edge is exactly the 45° roof. */}
          <div aria-hidden="true" className="roof-plane" />
          <div data-hero-phone className="relative">
            <LivePhone lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}
