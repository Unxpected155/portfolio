import type { CSSProperties } from "react";
import { InView } from "@/components/motion/InView";
import { Magnetic } from "@/components/motion/Magnetic";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { ContactChat } from "@/components/motion/ContactChat";
import { InviteHeading } from "@/components/motion/InviteHeading";
import type { Dictionary, Lang } from "@/content/types";
import { site, whatsappHref } from "@/lib/site";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * "Conversemos" (section 6/8): a navy band, the brand's calm and trustworthy
 * colour, so the grana WhatsApp button is the only warm spot and the eye goes
 * straight to it. Navy stays navy in dark mode: it is the closing moment.
 * (A full grana flood was tried and dropped: too loud for people deciding
 * whether to trust a stranger with their business.) The invitation comes alone
 * first; then the FAQ plays as a chat (ContactChat) ending on the button.
 */
export function Contact({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const { contact } = dict;

  return (
    <section
      id="contact"
      className="border-t border-border scroll-mt-16 pt-[var(--space-pause)] pb-[var(--space-tight)] text-cream"
    >
      {/* The invitation alone first, with silence around it; the details come after. */}
      <InView className="mx-auto max-w-[1200px] px-6" threshold={0.5}>
        <InviteHeading
          text={contact.heading}
          className="text-[length:var(--text-invite)] leading-[0.95] tracking-[-0.045em]"
        />
      </InView>
      <div className="mx-auto mt-10 max-w-[1200px] px-6 sm:mt-12">
        <InView className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          {/* A face beside the invitation: people trust a person before a page. */}
          <div className="rv flex max-w-[36rem] items-center gap-5" style={step(1)}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, already sized */}
            <img
              src="/images/gabriel/retrato-sm.webp"
              alt={contact.photoAlt}
              width={96}
              height={96}
              loading="lazy"
              className="size-20 flex-none rounded-full object-cover object-[50%_25%] sm:size-24"
            />
            <p className="text-xl leading-relaxed">{contact.body}</p>
          </div>
          {/* For whoever has already decided: the button, without the conversation. */}
          <div className="rv" style={step(2)}>
            <Magnetic strength={0.18}>
              <Button href={whatsappHref(lang)} dataPrimaryCta external>
                <WhatsAppIcon className="size-5" />
                {contact.cta}
              </Button>
            </Magnetic>
            <p className="mt-3 text-base">
              {contact.emailPrompt}{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-bold underline decoration-grana-light decoration-2 underline-offset-[5px] transition-colors duration-[120ms] hover:decoration-cream"
              >
                {site.email}
              </a>
            </p>
          </div>
        </InView>
      </div>

      {/* The FAQ, told as the conversation itself (pinned while it plays). */}
      <div className="mt-[var(--space-tight)]">
        <ContactChat lang={lang} contact={contact} />
      </div>
    </section>
  );
}
