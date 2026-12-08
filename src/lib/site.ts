export const site = {
  initials: "GP",
  email: "gabripb2004@gmail.com",
  location: "San José, Costa Rica",
  /**
   * Temporarily hides every link to GitHub (social icons in the header/footer
   * and the repo buttons on project cards and case studies). Set back to `true`
   * to restore them.
   */
  githubEnabled: true,
  social: {
    github: "https://github.com/Unxpected155",
    linkedin: "https://www.linkedin.com/in/gabriel-porras-brenes",
  },
  cv: {
    es: "/Gabriel_Porras_Brenes_CV.pdf",
    en: "/Gabriel_Porras_Brenes_CV.pdf",
  },
} as const;
