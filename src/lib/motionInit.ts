/** Head scripts shared with the server layout, so this must not be a client module. */
export const THEME_KEY = "theme";

/** Runs before first paint (inlined in <head>) so the page never flashes the wrong theme. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}document.documentElement.dataset.js="1"})();`;

export const MOTION_KEY = "motion-paused";

/** Inlined in <head> beside the theme script: restores the pause switch before paint. */
export const motionInitScript = `(function(){try{if(localStorage.getItem("${MOTION_KEY}")==="1")document.documentElement.dataset.paused="1"}catch(e){}})();`;

export const INTRO_KEY = "intro-seen";

/**
 * Marks the first visit to the home page for the intro, before paint, so the
 * page never flashes underneath it. Skipped on deep links, with reduced
 * motion, or with the pause switch on. `?intro` replays it (for review).
 */
export const introInitScript = `(function(){try{var d=document.documentElement;if(/^\\/(es|en)\\/?$/.test(location.pathname)&&!location.hash&&(/[?&]intro(=|&|$)/.test(location.search)||localStorage.getItem("${INTRO_KEY}")!=="1")&&localStorage.getItem("${MOTION_KEY}")!=="1"&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.intro="1"}catch(e){}})();`;
