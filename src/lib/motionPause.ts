"use client";

import { useSyncExternalStore } from "react";

/**
 * One switch pauses every loop on the site (the live app, the "Cómo te ayudo"
 * panels, the project pictures). It lives on <html data-paused> and in
 * localStorage, so it holds across pages and visits.
 */
import { MOTION_KEY as KEY } from "@/lib/motionInit";
const subscribe = (cb: () => void) => {
  const o = new MutationObserver(cb);
  o.observe(document.documentElement, { attributeFilter: ["data-paused"] });
  return () => o.disconnect();
};
const get = () => document.documentElement.dataset.paused === "1";

export function useMotionPaused() {
  return useSyncExternalStore(subscribe, get, () => false);
}

export function setMotionPaused(paused: boolean) {
  try {
    localStorage.setItem(KEY, paused ? "1" : "0");
  } catch {}
  if (paused) document.documentElement.dataset.paused = "1";
  else delete document.documentElement.dataset.paused;
}
