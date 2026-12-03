/**
 * Boot coordination between the first-load Preloader and the hero entrance.
 *
 * The preloader covers the screen while fonts/assets settle, then lifts. The
 * hero should hold its entrance until that curtain is gone, so the reveal is
 * seen rather than wasted behind the overlay. The handshake:
 *   - `willBoot()` decides, once per session, whether the boot screen runs at
 *     all (not for reduced-motion or returning visitors). Memoized at module
 *     scope so the Preloader and the hero always agree regardless of which
 *     effect runs first.
 *   - the preloader calls `markBooted()` as it lifts; the hero waits for
 *     `BOOT_DONE_EVENT` (or builds immediately when no boot runs this visit).
 */

export const BOOT_DONE_EVENT = "gp:boot-done";
export const BOOT_FLAG = "gp:booted";

type BootWindow = Window & { __gpBooted?: boolean };

let decision: boolean | null = null;

/** Whether the boot overlay should animate this visit (computed once). */
export function willBoot(): boolean {
  if (typeof window === "undefined") return false;
  if (decision !== null) return decision;
  try {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const already = sessionStorage.getItem(BOOT_FLAG) === "1";
    decision = !reduced && !already;
  } catch {
    decision = true;
  }
  return decision;
}

export function isBooted(): boolean {
  return typeof window !== "undefined" && (window as BootWindow).__gpBooted === true;
}

export function markBooted(): void {
  if (typeof window === "undefined") return;
  (window as BootWindow).__gpBooted = true;
  try {
    sessionStorage.setItem(BOOT_FLAG, "1");
  } catch {
    /* private mode */
  }
  window.dispatchEvent(new Event(BOOT_DONE_EVENT));
}
