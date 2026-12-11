"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/**
 * Phones only: once the first screen's button has scrolled away, a slim bar
 * keeps "Conversemos por WhatsApp" in reach. It steps aside whenever another
 * grana button is on screen, so there is never more than one.
 */
export function MobileCtaBar({ href, label }: { href: string; label: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll("[data-primary-cta]"));
    const hero = document.getElementById("hero-cta");
    if (!hero) return;
    const visible = new Set<Element>();
    let heroAbove = false;
    const update = () => setShow(heroAbove && visible.size === 0);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
        if (e.target === hero) heroAbove = !e.isIntersecting && e.boundingClientRect.top < 0;
      }
      update();
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  const external = href.startsWith("http");
  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <a
        href={href}
        tabIndex={show ? 0 : -1}
        {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
        className="flex min-h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-accent px-5 font-bold text-on-accent transition-transform duration-[120ms] active:scale-[0.97]"
      >
        <WhatsAppIcon className="size-5" />
        {label}
      </a>
    </div>
  );
}
