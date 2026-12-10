"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/**
 * Marks itself with `data-inview` the first time it scrolls into view, once.
 * The motion lives in CSS (`.rv`, `.draw-underline` in globals.css), so the
 * timing tokens stay in one place and reduced motion is handled there too.
 */
export function InView({
  children,
  as,
  className,
  id,
  threshold = 0.3,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  id?: string;
  threshold?: number;
}) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.setAttribute("data-inview", "");
        observer.disconnect();
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <Tag ref={ref} id={id} className={["in-view-scope", className].filter(Boolean).join(" ")}>
      {children}
    </Tag>
  );
}
