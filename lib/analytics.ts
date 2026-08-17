/**
 * Privacy-conscious analytics hook. No-ops until NEXT_PUBLIC_ANALYTICS_SRC/DOMAIN
 * are configured — no vendor is wired in by default, so nothing is collected
 * or sent anywhere out of the box.
 */
export function trackEvent(name: string, props?: Record<string, string | number | boolean>) {
  if (typeof window === "undefined") return;

  const w = window as typeof window & {
    plausible?: (name: string, opts?: { props?: Record<string, string | number | boolean> }) => void;
  };

  if (typeof w.plausible === "function") {
    w.plausible(name, props ? { props } : undefined);
  }
}
