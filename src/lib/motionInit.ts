/** Head scripts shared with the server layout, so this must not be a client module. */
export const THEME_KEY = "theme";

/** Runs before first paint: the site has one theme (dark); this only marks that JS runs. */
export const themeInitScript = `(function(){var d=document.documentElement;d.dataset.theme="dark";d.dataset.js="1";try{localStorage.removeItem("${THEME_KEY}")}catch(e){}})();`;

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
