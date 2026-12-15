export type Lang = "es" | "en";

export type NavCopy = {
  story: string;
  /** "Servicios": the three services on the home page. */
  services: string;
  help: string;
  work: string;
  contact: string;
  /** Name of the other language, shown in the switch. */
  otherLang: string;
  /** Link to /ingenieria, kept quiet next to the language switch. */
  tech: string;
};

export type HeroCopy = {
  headline: string;
  subhead: string;
  cta: string;
  secondary: string;
  /** Reassurance next to the main button. */
  reassurance: string;
  /** One honest proof line under the buttons. */
  proof: string;
  /** Label for the phone preview while the real screenshot is pending. */
  phoneLabel: string;
};

export type AboutCopy = {
  label: string;
  heading: string;
  /** Paragraphs before the quote. */
  before: string[];
  /** What friends and family said: the section's grana moment. */
  quote: string;
  /** Paragraph after the quote. */
  /** The pause: one word turns from the builder to the visitor ("mí" → "ti"). */
  pause: { lead: string; from: string; to: string; close: string; sr: string };
};

export type HelpStep = {
  title: string;
  body: string;
};

export type HelpCopy = {
  label: string;
  heading: string;
  steps: HelpStep[];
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

export type WorkStory = {
  key: "alli" | "dkolor" | "finanzas";
  name: string;
  /** Who and where, one short line. */
  meta: string;
  body: string;
  link?: { href: string; label: string; external?: boolean };
  /** The client's own words, only with their approval. */
  testimonial?: { quote: string; author: string };
  /** Alt text for the screenshots, in order: browser, then phones. */
  alts: string[];
};

export type ServiceSlug = "pagina-web" | "sistema-a-la-medida" | "automatizaciones-ia";

export type ServiceItem = {
  slug: ServiceSlug;
  title: string;
  /** The client's own words for the problem. */
  pain: string;
  body: string;
};

export type ServicesCopy = {
  label: string;
  heading: string;
  items: ServiceItem[];
  /** Maintenance and support: a complement to every service, not a page of its own. */
  care: string;
  more: string;
  /** The provisional service page, until each one is written. */
  soonNote: string;
  back: string;
};

export type WorkCopy = {
  label: string;
  heading: string;
  stories: WorkStory[];
  /** Closes the section: the wider track record. */
  backing: string[];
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
  project: string;
  backEngineering: string;
  techDetails: string;
  myRole: string;
  learned: string;
  ctaHeading: string;
  ctaBody: string;
  ctaButton: string;
  techClose: string;
  writeMe: string;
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

/** One vulnerable-vs-fixed code case in the /ingenieria Lab. Marks are 0-based line indexes. */
export type CodeCase = {
  key: string;
  title: string;
  file: string;
  vulnerable: string[];
  vulnerableMark: number[];
  fixed: string[];
  fixedMark: number[];
  risk: string;
  fix: string;
  detect: string;
};

export type CodeLabCopy = {
  label: string;
  heading: string;
  intro: string;
  note: string;
  casesLabel: string;
  vulnerable: string;
  fixed: string;
  risk: string;
  fixLabel: string;
  detect: string;
  cases: CodeCase[];
};

/** One step of "Mi recorrido" on /ingenieria. Listed newest first. */
export type Milestone = {
  year: string;
  title: string;
  org: string;
  detail?: string;
  /** Marks an award: the stone turns grana and gets a label. */
  award?: boolean;
};

/** /ingenieria: the page for recruiters and engineers. */
export type EngineeringNote = {
  title: string;
  problem: string;
  solution: string;
  check: string;
};

export type EngineeringCopy = {
  metaTitle: string;
  metaDescription: string;
  label: string;
  heading: string;
  summary: string;
  cv: string;
  cvNote: string;
  facts: string[];
  codeLab: CodeLabCopy;
  projectsLabel: string;
  projectsHeading: string;
  projects: {
    name: string;
    meta: string;
    award?: string;
    body: string;
    tags: string;
    link?: { href: string; label: string; external?: boolean };
  }[];
  notesLabel: string;
  /** Phones: the button that opens a note's solution and check. */
  /** The case tracker: list label, "Case 01" prefix and the two ticket states. */
  noteCase: { list: string; label: string; open: string; resolved: string };
  notesHeading: string;
  notesIntro: string;
  noteTerms: { problem: string; solution: string; check: string };
  notes: EngineeringNote[];
  experienceLabel: string;
  experienceHeading: string;
  awardLabel: string;
  milestones: Milestone[];
  jobs: { period: string; role: string; org: string; summary: string }[];
  education: { label: string; items: string[] };
  languages: { label: string; value: string };
  toolsLabel: string;
  toolsHeading: string;
  toolsIntro: string;
  /** "El camino de un cambio": the stages a change goes through, in order. */
  tools: { verb: string; caption: string; items: string[]; gate?: string }[];
  contactHeading: string;
  contactBody: string;
  contactEmail: string;
};

export type ContactCopy = {
  heading: string;
  body: string;
  /** Alt text for Gabriel's portrait beside the invitation and in Mi historia. */
  photoAlt: string;
  cta: string;
  response: string;
  emailPrompt: string;
  faq: { q: string; a: string }[];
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
  /** Label over the list of pages that do exist. */
  elsewhere: string;
  /** Short reply line beside the WhatsApp link. */
  talk: string;
};

export type FooterCopy = {
  techPrompt: string;
  techLink: string;
  /** One line under the technical band's heading: what they will find there. */
  techBody: string;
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
  help: HelpCopy;
  services: ServicesCopy;
  work: WorkCopy;
  contact: ContactCopy;
  engineering: EngineeringCopy;
  footer: FooterCopy;
  meta: MetaCopy;
  a11y: A11yCopy;
  notFound: NotFoundCopy;
  caseStudy: CaseStudyCopy;
};
