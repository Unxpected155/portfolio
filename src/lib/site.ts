export const site = {
  initials: "GP",
  // Cloudflare Email Routing → gporrasdev@gmail.com (must be live before publishing)
  email: "hola@gabrielporrasdev.com",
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
  /**
   * WhatsApp Business. Number in international format without "+" (e.g. 506XXXXXXXX).
   * Empty until Gabriel sets up the business line: buttons fall back to #contact.
   */
  whatsapp: {
    number: "50672052488",
    message: {
      es: "Hola Gabriel, vi tu página y me gustaría conversar sobre mi negocio.",
      en: "Hi Gabriel, I saw your site and would like to talk about my business.",
    },
  },
  cv: {
    es: "/Gabriel_Porras_Brenes_CV_ES.pdf",
    en: "/Gabriel_Porras_Brenes_CV.pdf",
  },
} as const;

/** WhatsApp link with the prefilled message, or the contact section while the number is pending. */
export function whatsappHref(lang: "es" | "en", text?: string): string {
  const { number, message } = site.whatsapp;
  if (!number) return "#contact";
  return `https://wa.me/${number}?text=${encodeURIComponent(text ?? message[lang])}`;
}
