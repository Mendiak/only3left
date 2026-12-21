/**
 * Thin wrapper around gtag. The script is only injected after the visitor
 * accepts analytics cookies (see LayoutClient), so trackEvent is a no-op
 * whenever consent has not been granted or the tag has not loaded yet.
 */
export const GA_MEASUREMENT_ID = "G-BDVRRFT95N";

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

export function trackEvent(name: string, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;

  window.gtag("event", name, params);
}
