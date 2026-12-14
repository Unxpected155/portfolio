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
import { MotionToggle } from "@/components/ui/MotionToggle";
import type { Dictionary, Lang } from "@/content/types";
import { site, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/cn";

/** Position in the header's entrance stagger (see `.nav-enter` in globals.css). */
const navStep = (i: number) => ({ "--n": i }) as React.CSSProperties;

type LenisLike = {
  start: () => void;
  stop: () => void;
  scrollTo: (target: Element | number, opts?: { offset?: number }) => void;
};

const getLenis = () => (window as unknown as { __lenis?: LenisLike }).__lenis;

/**
 * Light header: logo (the stone settles on load), the four links in regular
 * weight, "ES · EN" and "Hablemos" (only once the page's own grana buttons have
 * scrolled away). Once the visitor starts scrolling, the links gather into a
 * "Menú" pill: in the middle of the right edge on a computer, top right on a
 * phone. The pill opens a full-screen menu. Nothing ever moves to the bottom.
 */
export function Header({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  // How many of the page's grana buttons are on screen. Home starts with the hero's.
  const [ctasInView, setCtasInView] = useState(() => (pathname === `/${lang}` ? 1 : 0));
  const { navigate } = useViewTransition();
  const overlayRef = useRef<HTMLDivElement>(null);
  // Where the menu grows from and folds back into: the centre of the button that opened it.
  const originRef = useRef({ x: 0, y: 0 });
  const toggleMenu = (event: React.MouseEvent<HTMLElement>) => {
    const r = event.currentTarget.getBoundingClientRect();
    originRef.current = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    setOpen((value) => !value);
  };

  const otherLang: Lang = lang === "es" ? "en" : "es";
  const otherPath = pathname.replace(/^\/(es|en)(?=\/|$)/, `/${otherLang}`);
  const wa = whatsappHref(lang);
  const waExternal = wa.startsWith("http");
  const isHome = pathname === `/${lang}`;
  // The technical page has its own contact (no WhatsApp), so the header keeps quiet there.
  const isEngineering = pathname.startsWith(`/${lang}/ingenieria`);
  const ctaVisible = ctasInView === 0 && !isEngineering;

  const isStory = pathname.startsWith(`/${lang}/historia`);
  const sections = [
    { id: "servicios", label: dict.nav.services },
    { id: "work", label: dict.nav.work },
  ].map((item) => ({ ...item, href: isHome ? `#${item.id}` : `/${lang}#${item.id}`, current: active === item.id }));
  const pages = [
    { id: "historia", label: dict.nav.story, href: `/${lang}/historia`, current: isStory },
    { id: "ingenieria", label: dict.nav.tech, href: `/${lang}/ingenieria`, current: isEngineering },
  ];
  const nav = [...sections, ...pages];

  // The links gather into the "Menú" pill once the visitor starts scrolling.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setCollapsed(window.scrollY > 120);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  // Highlight the section in view. Rebinds after a route change.
  useEffect(() => {
    const triggers = sections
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

  // Menu: a circle of night grows out of the button that opened it and folds back into
  // it on close (one shape transforming, never a cut). The links rise in after it.
  useGSAP(
    () => {
      const overlay = overlayRef.current;
      if (!overlay) return;
      const items = overlay.querySelectorAll<HTMLElement>(".menu-item");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduced) {
        gsap.to(overlay, { autoAlpha: open ? 1 : 0, clipPath: "none", duration: 0.2 });
        gsap.set(items, { autoAlpha: 1, y: 0, filter: "none" });
        return;
      }
      const { x, y } = originRef.current;
      const ox = x || window.innerWidth - 40;
      const oy = y || 40;
      const radius = Math.hypot(Math.max(ox, window.innerWidth - ox), Math.max(oy, window.innerHeight - oy));
      gsap.killTweensOf([overlay, items]);
      if (open) {
        gsap.set(overlay, { autoAlpha: 1 });
        gsap.fromTo(
          overlay,
          { clipPath: `circle(0px at ${ox}px ${oy}px)` },
          { clipPath: `circle(${radius}px at ${ox}px ${oy}px)`, duration: 0.9, ease: "expo.inOut" },
        );
        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 28, filter: "blur(6px)" },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: "expo.out", stagger: 0.06, delay: 0.38 },
        );
      } else {
        gsap.to(items, { autoAlpha: 0, y: -12, filter: "blur(4px)", duration: 0.3, ease: "power2.in", stagger: 0.03 });
        gsap.to(overlay, {
          clipPath: `circle(0px at ${ox}px ${oy}px)`,
          duration: 0.7,
          ease: "expo.inOut",
          delay: 0.12,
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

  const linkClass = (current: boolean) =>
    cn(
      "inline-flex min-h-12 items-center whitespace-nowrap px-2 underline-offset-[10px] transition-colors duration-[120ms] hover:text-text xl:px-3",
      current ? "text-text underline decoration-accent decoration-2" : "text-muted",
    );

  const langSwitch = (big = false) => (
    <span className={cn("inline-flex items-center", big ? "text-lg" : "text-sm")}>
      <span aria-current="true" className="px-1 font-semibold text-text">
        {lang.toUpperCase()}
      </span>
      <span aria-hidden="true" className="text-faint">
        ·
      </span>
      <a
        href={otherPath}
        onClick={switchLang}
        hrefLang={otherLang}
        lang={otherLang}
        aria-label={dict.nav.otherLang}
        className="inline-flex min-h-12 min-w-10 items-center justify-center px-1 text-muted transition-colors duration-[120ms] hover:text-text"
      >
        {otherLang.toUpperCase()}
      </a>
    </span>
  );

  const menuLabel = open ? dict.a11y.closeMenu.split(" ")[0] : lang === "es" ? "Menú" : "Menu";

  return (
    <>
      <header className="site-header fixed inset-x-0 top-0 z-50 bg-bg" data-collapsed={collapsed}>
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 px-6 sm:h-16">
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
            className="nav-enter inline-flex min-h-12 items-center"
            style={navStep(0)}
            aria-label={dict.name}
          >
            <Logo className="h-5 sm:h-6" title={dict.name} />
          </Link>

          <div className="header-links hidden items-center gap-1 xl:flex" data-collapsed={collapsed} inert={collapsed}>
            <nav aria-label={lang === "es" ? "Principal" : "Main"}>
              <ul className="flex items-center">
                {nav.map((item, i) => (
                  <li key={item.id} className="nav-enter" style={navStep(i + 1)}>
                    {item.href.startsWith("/") && !item.href.includes("#") ? (
                      <Link href={item.href} aria-current={item.current ? "page" : undefined} className={linkClass(item.current)}>
                        {item.label}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        onClick={(event) => goTo(event, item.href)}
                        aria-current={item.current ? "true" : undefined}
                        className={linkClass(item.current)}
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            <span aria-hidden="true" className="nav-enter mx-2 h-5 w-px bg-border" style={navStep(nav.length + 1)} />
            <span className="nav-enter" style={navStep(nav.length + 1)}>
              {langSwitch()}
            </span>
            <span className="nav-enter" style={navStep(nav.length + 2)}>
              <MotionToggle lang={lang} className="inline-flex" />
            </span>
          </div>

          <div className="nav-enter flex items-center gap-2 sm:gap-3" style={navStep(nav.length + 3)}>
            <div className="header-cta hidden lg:block" data-visible={ctaVisible}>
              <Button href={wa} external={waExternal} className="min-h-11 px-5 py-2.5">
                {dict.nav.contact}
              </Button>
            </div>

            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={open}
              aria-controls="site-menu"
              className="inline-flex min-h-12 cursor-pointer items-center gap-3 pl-2 xl:hidden"
            >
              {menuLabel}
              <span className="menu-toggle-icon" data-open={open} aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Wide screens: the links gathered into a narrow vertical pill in the middle of the right edge, in the page margin. */}
      <button
        type="button"
        onClick={toggleMenu}
        aria-expanded={open}
        aria-controls="site-menu"
        data-shown={collapsed || open}
        tabIndex={collapsed || open ? 0 : -1}
        aria-hidden={!(collapsed || open)}
        className="menu-pill fixed top-1/2 right-4 z-[60] hidden w-12 cursor-pointer flex-col items-center gap-4 rounded-full bg-surface py-5 ring-1 ring-border xl:inline-flex"
      >
        <span className="menu-toggle-icon" data-open={open} aria-hidden="true">
          <span />
          <span />
        </span>
        <span className="menu-pill-label">{menuLabel}</span>
      </button>

      <div
        id="site-menu"
        ref={overlayRef}
        className="menu-overlay"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="mx-auto flex h-full max-w-[1200px] flex-col px-6 pt-24 pb-10 lg:pt-32">
          <nav aria-label={lang === "es" ? "Menú principal" : "Main menu"}>
            <ul className="flex flex-col gap-1">
              {nav.map((item) => (
                <li key={item.id} className="menu-item">
                  <a
                    href={item.href}
                    onClick={(event) => {
                      if (item.href.startsWith("#")) goTo(event, item.href);
                      else setOpen(false);
                    }}
                    aria-current={item.current ? "page" : undefined}
                    className={cn(
                      "flex min-h-14 items-center font-display text-[length:var(--text-h1)] font-medium tracking-[-0.02em] transition-colors duration-[120ms]",
                      item.current ? "text-accent" : "text-text hover:text-accent",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu-item mt-8">
            <Button href={wa} external={waExternal} className="w-full sm:w-auto">
              <WhatsAppIcon className="size-5" />
              {dict.hero.cta}
            </Button>
          </div>

          <div className="menu-item mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <div className="flex items-center gap-3">
              {langSwitch(true)}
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
