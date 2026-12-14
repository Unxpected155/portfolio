import type { CSSProperties } from "react";

/** A client's own words (approved by them), set under a case. */
export function Testimonial({ quote, author, style }: { quote: string; author: string; style?: CSSProperties }) {
  return (
    <figure className="rv testimonial mt-6" style={style}>
      <blockquote className="text-lg leading-relaxed text-text">
        <span aria-hidden="true" className="testimonial-mark">
          “
        </span>
        {quote}
      </blockquote>
      <figcaption className="mt-3 text-sm font-semibold text-muted">{author}</figcaption>
    </figure>
  );
}
