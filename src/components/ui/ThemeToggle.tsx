"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import type { Lang } from "@/content/types";
import { cn } from "@/lib/cn";

type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

/** Runs before first paint (inlined in <head>) so the page never flashes the wrong theme. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}document.documentElement.dataset.js="1"})();`;

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  const swap = () => {
    root.dataset.theme = theme;
  };
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => unknown;
  };
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Cross-fade the whole page (200 ms, see globals.css) instead of a hard jump in brightness.
  if (doc.startViewTransition && !reduced) doc.startViewTransition(swap);
  else swap();
}

/** The theme lives on <html data-theme>; subscribe to it instead of copying it into state. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const getTheme = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";
const getServerTheme = (): Theme => "light";

/** `className` sets the display (default inline-flex), so callers can hide it per breakpoint. */
export function ThemeToggle({
  lang,
  className = "inline-flex",
}: {
  lang: Lang;
  className?: string;
}) {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);

  // Follow the system setting until the visitor picks a theme on purpose.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event: MediaQueryListEvent) => {
      if (localStorage.getItem(STORAGE_KEY)) return;
      applyTheme(event.matches ? "dark" : "light");
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const isDark = theme === "dark";
  const label =
    lang === "es"
      ? isDark
        ? "Cambiar a modo claro"
        : "Cambiar a modo oscuro"
      : isDark
        ? "Switch to light mode"
        : "Switch to dark mode";

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => {
        const next: Theme = isDark ? "light" : "dark";
        localStorage.setItem(STORAGE_KEY, next);
        applyTheme(next);
      }}
      className={cn(
        "size-12 cursor-pointer items-center justify-center rounded-lg text-text transition-[background-color,transform] duration-[120ms] ease-[var(--ease-on-screen)] hover:bg-surface active:scale-[0.97]",
        className,
      )}
    >
      {/* Both icons render on the server; CSS picks one so there is no flash before hydration. */}
      <Sun aria-hidden="true" strokeWidth={1.75} className="hidden size-5 [html[data-theme=dark]_&]:block" />
      <Moon aria-hidden="true" strokeWidth={1.75} className="size-5 [html[data-theme=dark]_&]:hidden" />
    </button>
  );
}
