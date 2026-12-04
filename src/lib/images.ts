const ALLOWED_HOSTS = new Set(["emdadkhodroali.ir", "www.emdadkhodroali.ir"]);

/**
 * Keep image fields safe for next/image:
 * - local absolute paths are always allowed;
 * - only the production domain is allowed for remote URLs;
 * - anything else falls back to a local image instead of crashing the page.
 */
export function safeImageSrc(src: string | undefined | null, fallback: string): string {
  if (!src) return fallback;
  if (src.startsWith("/") && !src.startsWith("//")) return src;

  try {
    const url = new URL(src);
    if ((url.protocol === "https:" || url.protocol === "http:") && ALLOWED_HOSTS.has(url.hostname)) {
      return src;
    }
  } catch {
    // Ignore invalid URLs and use the fallback.
  }

  return fallback;
}
