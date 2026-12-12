"use client";

import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useViewTransition } from "@/components/motion/TransitionProvider";
import { Button } from "@/components/ui/Button";
import { LinkedinIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MotionToggle } from "@/components/ui/MotionToggle";
import type { Dictionary, Lang } from "@/content/types";
import { site, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/cn";

type LenisLike = {
  start: () => void;
  stop: () => void;
  scrollTo: (target: Element | number, opts?: { offset?: number }) => void;
};

const getLenis = () => (window as unknown as { __lenis?: LenisLike }).__lenis;

/**
 * Solid header from DESIGN.md: logo (the stone settles on load), the three story
 * links, the language and theme switches, and "Conversemos". That button only
 * appears once the hero's WhatsApp button has scrolled away, so there is never
 * more than one grana button on screen. Phones get a full-screen menu.
 */
export function Header({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const pathname = usePathname();
  // How many of the page's grana buttons are on screen. Home starts with the hero's.
  const [ctasInView, setCtasInView] = useState(() => (pathname === `/${lang}` ? 1 : 0));
  const { navigate } = useViewTransition();
  const overlayRef = useRef<HTMLDivElement>(null);

  const otherLang: Lang = lang === "es" ? "en" : "es";
  const otherPath = pathname.replace(/^\/(es|en)(?=\/|$)/, `/${otherLang}`);
  const wa = whatsappHref(lang);
  const waExternal = wa.startsWith("http");
  const isHome = pathname === `/${lang}`;
  // The technical page has its own contact (no WhatsApp), so the header keeps quiet there.
  const isEngineering = pathname.startsWith(`/${lang}/ingenieria`);
  const ctaVisible = ctasInView === 0 && !isEngineering;

  const nav = [
    { id: "historia", label: dict.nav.story },
    { id: "ayuda", label: dict.nav.help },
    { id: "work", label: dict.nav.work },
  ].map((item) => ({ ...item, href: isHome ? `#${item.id}` : `/${lang}#${item.id}` }));

  // Highlight the section in view. Rebinds after a route change.
  useEffect(() => {
    const triggers = nav
      .map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return null;
        return ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (self.isActive) setActive(id);
            else setActive((current) => (current === id ? "" : current));
          },
        });
      })
      .filter(Boolean);
    return () => triggers.forEach((t) => t?.kill());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Watch every grana button on the page: the header's only shows while none is on screen.
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll("[data-primary-cta]"));
    if (targets.length === 0) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setCtasInView(visible.size);
      },
      { rootMargin: "-64px 0px 0px 0px" },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [pathname]);

  // Lock background scroll and close on Escape while the menu is open.
  useEffect(() => {
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Menu: opens downward from the header and closes the same way (450 ms in, 250 ms out).
  useGSAP(
    () => {
      const overlay = overlayRef.current;
      if (!overlay) return;
      const items = overlay.querySelectorAll<HTMLElement>(".menu-item");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduced) {
        gsap.set(overlay, { autoAlpha: open ? 1 : 0, clipPath: "none" });
        gsap.set(items, { autoAlpha: 1, y: 0 });
        return;
      }
      if (open) {
        gsap.set(overlay, { autoAlpha: 1 });
        gsap.fromTo(
          overlay,
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0% 0)", duration: 0.45, ease: "expo.out" },
        );
        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.45, ease: "expo.out", stagger: 0.06, delay: 0.08 },
        );
      } else {
        gsap.to(overlay, {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.25,
          ease: "power2.in",
          onComplete: () => gsap.set(overlay, { autoAlpha: 0 }),
        });
      }
    },
    { dependencies: [open] },
  );

  const goTo = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // From another page the link carries the home path: let the router follow it.
    if (!href.startsWith("#")) return;
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    setOpen(false);
    const lenis = getLenis();
    if (lenis) {
      lenis.start();
      lenis.scrollTo(target, { offset: -80 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const switchLang = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setOpen(false);
    navigate(otherPath);
  };

  return (
    <>
      <header className="site-header fixed inset-x-0 top-0 z-50 bg-bg">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-6 sm:h-20">
          <Link
            href={`/${lang}`}
            onClick={(event) => {
              // Already home: Next keeps the scroll on a same-page link, so go to the top ourselves.
              if (!isHome) return;
              event.preventDefault();
              setOpen(false);
              history.replaceState(null, "", `/${lang}`);
              const lenis = getLenis();
              if (lenis) {
                lenis.start();
                lenis.scrollTo(0);
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="inline-flex min-h-12 items-center"
            aria-label={dict.name}
          >
            <Logo className="h-[22px] sm:h-7" title={dict.name} />
          </Link>

          <nav aria-label={lang === "es" ? "Principal" : "Main"} className="hidden lg:block">
            <ul className="flex items-center gap-2">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(event) => goTo(event, item.href)}
                    aria-current={active === item.id ? "true" : undefined}
                    className={cn(
                      "inline-flex min-h-12 items-center whitespace-nowrap px-2 font-semibold underline-offset-[10px] xl:px-3 transition-colors duration-[120ms] hover:text-accent",
                      active === item.id
                        ? "text-text underline decoration-accent decoration-2"
                        : "text-muted",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href={`/${lang}/ingenieria`}
              aria-current={isEngineering ? "page" : undefined}
              className={cn(
                "hidden min-h-12 items-center whitespace-nowrap px-2 font-semibold transition-colors duration-[120ms] hover:text-text xl:inline-flex",
                isEngineering ? "text-text underline decoration-accent decoration-2 underline-offset-8" : "text-muted",
              )}
            >
              {dict.nav.tech}
            </Link>
            <a
              href={otherPath}
              onClick={switchLang}
              hrefLang={otherLang}
              lang={otherLang}
              className="hidden min-h-12 items-center px-2 font-semibold text-muted transition-colors duration-[120ms] hover:text-text sm:inline-flex"
            >
              {dict.nav.otherLang}
            </a>
            <MotionToggle lang={lang} className="hidden sm:inline-flex" />
            <ThemeToggle lang={lang} className="hidden sm:inline-flex" />

            <div className="header-cta hidden lg:block" data-visible={ctaVisible}>
              <Button href={wa} external={waExternal} className="min-h-12 px-5 py-3">
                {dict.nav.contact}
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="inline-flex min-h-12 cursor-pointer items-center gap-3 pl-2 font-bold lg:hidden"
            >
              {open ? dict.a11y.closeMenu.split(" ")[0] : lang === "es" ? "Menú" : "Menu"}
              <span className="menu-toggle-icon" data-open={open} aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        ref={overlayRef}
        className="menu-overlay lg:hidden"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="mx-auto flex h-full max-w-[1200px] flex-col px-6 pt-28 pb-10">
          <nav aria-label={lang === "es" ? "Menú principal" : "Main menu"}>
            <ul className="flex flex-col gap-1">
              {nav.map((item) => (
                <li key={item.id} className="menu-item">
                  <a
                    href={item.href}
                    onClick={(event) => goTo(event, item.href)}
                    className={cn(
                      "flex min-h-14 items-center font-display text-[length:var(--text-h2)] font-semibold tracking-[-0.02em] transition-colors duration-[120ms]",
                      active === item.id ? "text-accent" : "text-text hover:text-accent",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu-item mt-6">
            <Link
              href={`/${lang}/ingenieria`}
              onClick={() => setOpen(false)}
              aria-current={isEngineering ? "page" : undefined}
              className="inline-flex min-h-12 items-center gap-2 text-lg font-semibold text-muted underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-text"
            >
              {dict.nav.tech}
            </Link>
          </div>

          <div className="menu-item mt-6">
            <Button href={wa} external={waExternal} className="w-full sm:w-auto">
              <WhatsAppIcon className="size-5" />
              {dict.hero.cta}
            </Button>
          </div>

          <div className="menu-item mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <div className="flex items-center gap-2">
              <a
                href={otherPath}
                onClick={switchLang}
                hrefLang={otherLang}
                lang={otherLang}
                className="inline-flex min-h-12 items-center pr-2 font-bold text-text"
              >
                {dict.nav.otherLang}
              </a>
              <ThemeToggle lang={lang} />
              <MotionToggle lang={lang} />
            </div>
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${site.email}`}
                aria-label={lang === "es" ? "Correo" : "Email"}
                className="inline-flex size-12 items-center justify-center text-muted transition-colors hover:text-accent"
              >
                <Mail className="size-5" aria-hidden="true" />
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn"
                className="inline-flex size-12 items-center justify-center text-muted transition-colors hover:text-accent"
              >
                <LinkedinIcon className="size-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
