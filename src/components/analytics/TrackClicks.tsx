"use client";

import { useEffect } from "react";

type Umami = { track: (event: string, data?: Record<string, string>) => void };

/**
 * One listener for the whole site: counts the clicks that matter in Umami,
 * so no link needs its own tracking attribute.
 *  - "whatsapp": any link to wa.me (the "Hablemos" buttons, packages, chat).
 *  - "cv": a download of the CV.
 *  - "email": a mailto link.
 * Each event says where it happened: the page and the nearest section id
 * (or "header" / "footer"). Without the Umami script nothing is sent.
 */
export function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement)) return;
      const href = a.getAttribute("href") ?? "";
      const event = href.startsWith("https://wa.me/")
        ? "whatsapp"
        : href.endsWith(".pdf")
          ? "cv"
          : href.startsWith("mailto:")
            ? "email"
            : null;
      if (!event) return;
      const where =
        a.closest("header") ? "header" : a.closest("footer") ? "footer" : (a.closest("section[id]")?.id ?? "page");
      (window as unknown as { umami?: Umami }).umami?.track(event, {
        page: location.pathname,
        place: where,
        label: (a.textContent ?? "").trim().slice(0, 60),
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
