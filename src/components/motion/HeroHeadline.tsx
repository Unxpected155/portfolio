import type { CSSProperties } from "react";

/**
 * The hero headline rises word by word from behind a mask, once, on load
 * (reference: Museum of Motion "Mask", variant Rise). Pure CSS, so it starts with
 * the first paint instead of waiting for JavaScript: the headline is the page's
 * largest element (LCP) and must not wait. Reduced motion shows it at once.
 */
export function HeroHeadline({ children, className }: { children: string; className?: string }) {
  const words = children.split(" ");
  return (
    <h1 className={className} aria-label={children}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="hero-word">
            <span className="hero-word-in" style={{ "--w": i } as CSSProperties}>
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </h1>
  );
}
