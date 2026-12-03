export type Lang = "es" | "en";

export type NavCopy = {
  work: string;
  about: string;
  contact: string;
};

export type HeroCopy = {
  eyebrow: string;
  role: string;
  tagline: string;
  /** Three plain-language proofs, shown as a strip under the tagline. */
  capabilities: string[];
  ctaPrimary: string;
  ctaSecondary: string;
  scroll: string;
};

export type AboutCopy = {
  label: string;
  heading: string;
  body: string[];
};

export type PillarItem = {
  key: string;
  title: string;
  body: string;
  points: string[];
};

export type PillarsCopy = {
  label: string;
  heading: string;
  items: PillarItem[];
};

export type ProjectsCopy = {
  label: string;
  heading: string;
  intro: string;
  viewCase: string;
  liveDemo: string;
  code: string;
};

export type CaseStudyCopy = {
  back: string;
  challenge: string;
  howItWorks: string;
  flowNote: string;
  features: string;
  gallery: string;
  details: string;
  role: string;
  year: string;
  recognition: string;
  stack: string;
  repo: string;
};

export type StackGroup = {
  title: string;
  items: string[];
  /** Short descriptor shown next to the group title (e.g. "SAST · SCA · contenedores"). */
  note?: string;
  /** Highlights the group as a specialty (used for the Security block). */
  accent?: boolean;
};

export type StackCopy = {
  label: string;
  heading: string;
  groups: StackGroup[];
};

export type LabCopy = {
  label: string;
  heading: string;
  intro: string;
  /** Small footnote under the terminal. */
  caption: string;
  /** Replay-button label. */
  replay: string;
  /**
   * Plain-language narration shown above the terminal, synced to each phase so
   * a non-technical visitor can follow what the jargon is doing.
   */
  narrate: {
    scanning: string;
    blocked: string;
    passed: string;
  };
};

export type ExperienceItem = {
  period: string;
  role: string;
  summary: string;
};

export type ExperienceCopy = {
  label: string;
  heading: string;
  items: ExperienceItem[];
  awards: string[];
};

export type ContactCopy = {
  label: string;
  heading: string;
  headingAccent: string;
  body: string;
  ctaLabel: string;
  availability: string;
  copy: string;
  copied: string;
};

export type A11yCopy = {
  skipToContent: string;
  backToTop: string;
  openMenu: string;
  closeMenu: string;
};

export type NotFoundCopy = {
  title: string;
  body: string;
  cta: string;
};

export type FooterCopy = {
  builtWith: string;
  rights: string;
};

export type MetaCopy = {
  title: string;
  description: string;
};

export type Dictionary = {
  name: string;
  nav: NavCopy;
  hero: HeroCopy;
  about: AboutCopy;
  pillars: PillarsCopy;
  projects: ProjectsCopy;
  stack: StackCopy;
  lab: LabCopy;
  experience: ExperienceCopy;
  contact: ContactCopy;
  footer: FooterCopy;
  meta: MetaCopy;
  a11y: A11yCopy;
  notFound: NotFoundCopy;
  caseStudy: CaseStudyCopy;
};
