import type { CSSProperties } from "react";

/**
 * "Hablemos." entrance (CSS only, played once by the parent InView), firm and
 * surprising: the letters slam down onto the line with no bounce and the word
 * recoils from the hit; then the full stop stamps in as the logo's grana stone
 * and a shockwave rings out from it. Reduced motion and no-JS show the word.
 */
export function InviteHeading({ text, className }: { text: string; className?: string }) {
  const hasStop = /[.]$/.test(text);
  const word = hasStop ? text.slice(0, -1) : text;
  const letters = Array.from(word);

  return (
    <h2 className={["invite", className].filter(Boolean).join(" ")} aria-label={text}>
      <span aria-hidden="true" className="invite-glow" />
      <span aria-hidden="true" className="invite-mask">
        {letters.map((ch, i) => (
          <span key={i} className="invite-char" style={{ "--c": i } as CSSProperties}>
            {ch === " " ? "\u00a0" : ch}
          </span>
        ))}
        {hasStop ? (
          <span className="invite-stone" style={{ "--c": letters.length } as CSSProperties} />
        ) : null}
      </span>
    </h2>
  );
}
