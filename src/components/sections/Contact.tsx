import type { CSSProperties } from "react";
import { InView } from "@/components/motion/InView";
import { Magnetic } from "@/components/motion/Magnetic";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { ChatPreview } from "@/components/motion/ChatPreview";
import type { Dictionary, Lang } from "@/content/types";
import { site, whatsappHref } from "@/lib/site";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * "Conversemos" (section 6/8): a navy band, the brand's calm and trustworthy
 * colour, so the grana WhatsApp button is the only warm spot and the eye goes
 * straight to it. Navy stays navy in dark mode: it is the closing moment.
 * (A full grana flood was tried and dropped: too loud for people deciding
 * whether to trust a stranger with their business.)
 */
export function Contact({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const { contact } = dict;

  return (
    <section
      id="contact"
      className="on-navy scroll-mt-16 bg-navy pt-[var(--space-pause)] pb-[var(--space-section)] text-cream"
    >
      {/* The invitation alone first, with silence around it; the details come after. */}
      <InView className="mx-auto max-w-[1200px] px-6">
        <h2
          className="rv text-[length:var(--text-invite)] leading-[0.95] tracking-[-0.045em]"
          style={step(0)}
        >
          {contact.heading}
        </h2>
      </InView>
      <div className="mx-auto mt-[var(--space-tight)] grid max-w-[1200px] gap-16 px-6 lg:grid-cols-[7fr_5fr] lg:gap-20">
        <InView>
          <p className="rv max-w-[32rem] text-xl leading-relaxed" style={step(1)}>
            {contact.body}
          </p>

          <div className="rv mt-10" style={step(2)}>
            <Magnetic strength={0.18}>
              <Button href={whatsappHref(lang)} dataPrimaryCta external>
                <WhatsAppIcon className="size-5" />
                {contact.cta}
              </Button>
            </Magnetic>
            <p className="mt-4 text-base">{contact.response}</p>
            <p className="mt-1 text-base">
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

        <InView as="div" className="lg:pt-4" threshold={0.2}>
          <ChatPreview lang={lang} />
          <dl className="mt-10 divide-y divide-cream/15 border-y border-cream/15">
            {contact.faq.map((item, i) => (
              <div key={item.q} className="rv py-7" style={step(i + 1)}>
                <dt className="flex gap-3 font-[family-name:var(--font-display)] text-[length:var(--text-h3)] leading-snug tracking-[-0.01em]">
                  <span aria-hidden="true" className="mt-[0.5em] size-2 flex-none rotate-45 bg-grana-light" />
                  {item.q}
                </dt>
                <dd className="mt-3 pl-5 text-lg">{item.a}</dd>
              </div>
            ))}
          </dl>
        </InView>
      </div>
    </section>
  );
}
