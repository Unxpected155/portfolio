import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Buttons from DESIGN.md: 56 px tall, 8 px corners, bold Atkinson label.
 * - primary: the one grana action per screen ("Conversemos").
 * - secondary: supporting actions, outlined in the text color.
 * - onGrana: a primary action on a grana surface.
 * - onNavy: a supporting action on a navy band (cream outline).
 * Press feedback is instant (97 % scale on press, 120 ms).
 */
type Variant = "primary" | "secondary" | "onGrana" | "onNavy" | "ghost";

const base =
  "inline-flex min-h-14 items-center justify-center gap-2.5 rounded-lg px-7 py-4 text-base font-bold leading-tight tracking-[0.01em] cursor-pointer select-none transition-[background-color,border-color,color,transform] duration-[120ms] ease-[var(--ease-on-screen)] active:scale-[0.97]";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-hover",
  secondary:
    "border-[1.5px] border-text text-text hover:bg-text hover:text-bg",
  onGrana: "bg-cream text-grana hover:bg-sand",
  onNavy: "border-[1.5px] border-cream text-cream hover:bg-cream hover:text-navy",
  // Kept for legacy sections until they are rebuilt.
  ghost: "border-[1.5px] border-text text-text hover:bg-text hover:text-bg",
};

export function Button({
  href,
  external,
  variant = "primary",
  className,
  children,
  type = "button",
  id,
  dataPrimaryCta,
  download,
}: {
  href?: string;
  external?: boolean;
  variant?: Variant;
  className?: string;
  children: ReactNode;
  type?: "button" | "submit";
  id?: string;
  /** Marks the screen's grana action: the header hides its own while one is visible. */
  dataPrimaryCta?: boolean;
  /** A file to save (the CV), not a page to open. */
  download?: boolean;
}) {
  const data = dataPrimaryCta ? { "data-primary-cta": "" } : {};
  const classes = cn(base, variants[variant], className);

  if (href) {
    if (download || href.startsWith("mailto:")) {
      return (
        <a id={id} {...data} href={href} download={download || undefined} className={classes}>
          {children}
        </a>
      );
    }
    if (external) {
      return (
        <a id={id} {...data} href={href} target="_blank" rel="noreferrer noopener" className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link id={id} {...data} href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button id={id} {...data} type={type} className={classes}>
      {children}
    </button>
  );
}
