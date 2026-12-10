import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { SectionNumber } from "@/components/motion/SectionNumber";
import { TrustInstrument } from "@/components/motion/TrustInstrument";
import type { Dictionary } from "@/content/types";

/**
 * "Lab" — the AppSec proof. The rest of the site states the security work; here
 * the visitor operates it: a trust instrument with four defenses they can
 * switch off and on, watching the app's risk heat to red and settle back to
 * blue, each gap explained in plain language.
 */
export function Lab({ dict }: { dict: Dictionary }) {
  return (
    <section
      id="lab"
      className="relative scroll-mt-24 overflow-hidden px-6 py-24 md:py-32"
    >
      <SectionNumber value="05" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel index="05">{dict.lab.label}</SectionLabel>
        </Reveal>
        <SplitHeading className="mt-4 font-display text-[length:var(--text-h1)] font-bold leading-[1.06] tracking-tight">
          {dict.lab.heading}
        </SplitHeading>
        <Reveal as="p" className="mt-6 max-w-[52ch] text-lg text-muted">
          {dict.lab.intro}
        </Reveal>

        <Reveal className="mt-12">
          <TrustInstrument dict={dict.lab} />
        </Reveal>
      </div>
    </section>
  );
}
