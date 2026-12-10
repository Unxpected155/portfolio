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

/** One defense the visitor can toggle on the trust instrument, with the attack
 *  it stops and the plain-language consequence of switching it off. */
export type LabDefense = {
  /** Plain-language defense name shown on the control (e.g. "Sanitización"). */
  label: string;
  /** Plain phrase naming the attack it stops (e.g. "frena XSS"). */
  tech: string;
  /** Plain-language consequence shown when the defense is turned off. */
  consequence: string;
};

export type LabCopy = {
  label: string;
  heading: string;
  intro: string;
  /** Status word in the dial when every defense is on. */
  stateSafe: string;
  /** Status word in the dial when at least one defense is off. */
  stateExposed: string;
  /** Noun for the open-vector count, singular / plural (e.g. "vector abierto"). */
  vectorOne: string;
  vectorMany: string;
  /** Legend under the dial: all safe / one open / many open (uses "{n}"). */
  legendSafe: string;
  legendOne: string;
  legendMany: string;
  /** Per-control badge: defense active / exposed. */
  badgeOn: string;
  badgeOff: string;
  /** The four defenses, in order. */
  defenses: LabDefense[];
  /** Hint shown before the visitor interacts. */
  hint: string;
  /** Hint once every defense is back on (after interacting). */
  hintSafe: string;
  /** Hint while at least one defense is off. */
  hintExposed: string;
  /** Accessible label for the instrument as a whole. */
  dialLabel: string;
  /** Small footnote under the instrument. */
  caption: string;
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
