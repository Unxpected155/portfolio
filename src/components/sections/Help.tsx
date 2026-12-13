import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { CSSProperties } from "react";
import { InView } from "@/components/motion/InView";
import { Button } from "@/components/ui/Button";
import { HelpChapters } from "@/components/motion/HelpChapters";
import type { Dictionary, Lang } from "@/content/types";
import { whatsappHref } from "@/lib/site";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * "Cómo te ayudo": the three steps as pinned chapters, each with a live panel
 * of what that step looks like (HelpChapters). The button closes the section.
 */
export function Help({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const { help } = dict;
  const wa = whatsappHref(lang);

  return (
    <section
      id="ayuda"
      className="border-t border-border scroll-mt-20 py-24 sm:py-32 lg:pt-0 lg:pb-32"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <HelpChapters
          lang={lang}
          steps={help.steps}
          head={
            <InView>
              <p
                className="rv flex items-center gap-3 text-base font-semibold text-muted"
                style={step(0)}
              >
                <span
                  aria-hidden="true"
                  className="size-2 rotate-45 bg-accent"
                />
                {help.label}
              </p>
              <h2
                className="rv mt-4 text-[length:var(--text-h1)] leading-[1.06] tracking-[-0.03em]"
                style={step(1)}
              >
                {help.heading}
              </h2>
            </InView>
          }
        />
        <div className="mt-12 lg:mt-0">
          <Button href={wa} external={wa.startsWith("http")} dataPrimaryCta>
            <WhatsAppIcon className="size-5" />
            {dict.hero.cta}
          </Button>
          <p className="mt-2 text-base text-muted">{dict.hero.reassurance}</p>
        </div>
      </div>
    </section>
  );
}
