"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type LenisLike = { scrollTo: (target: number, opts?: { duration?: number }) => void };

/**
 * Back to top (final pass): a plain square-ish control in the page's own
 * colours, 48 px, 8 px corners like the buttons. Shows after the first screen,
 * only from 640 px up (phones already scroll to top from the status bar, and
 * on a phone it covered text). No ring, no blur, nothing rotated.
 */
export function BackToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setVisible(window.scrollY > window.innerHeight * 0.8));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleClick = () => {
    const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
    if (lenis && !reduced) lenis.scrollTo(0, { duration: 0.8 });
    else window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      tabIndex={visible ? 0 : -1}
      className={`fixed right-6 bottom-6 z-30 hidden size-12 cursor-pointer place-items-center rounded-lg border-[1.5px] border-text bg-bg text-text transition-[opacity,transform,background-color,color] duration-200 ease-[var(--ease-out-expo)] hover:bg-text hover:text-bg active:scale-[0.97] sm:grid ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  );
}
