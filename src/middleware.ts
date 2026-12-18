import { NextResponse, type NextRequest } from "next/server";

/**
 * Legacy WordPress → Next.js redirects.
 *
 * `next.config.ts` redirects do not match percent-encoded Persian paths
 * (browsers always encode them), and trailing-slash normalisation adds an
 * extra hop. Middleware decodes the path and returns a single 308 straight to
 * the final destination, which is what search engines expect after a migration.
 */
const legacyRedirects: Record<string, string> = {
  "/خدمات-ما": "/services",
  "/درباره-ما": "/about",
  "/تماس-با-ما": "/contact",
  "/وبلاگ": "/blog",

  "/service/خودروبر-کفی-هشت-رود": "/services/flatbed-tow",
  "/service/یدک-کش-شبانه-روزی": "/services/tow-truck",
  "/service/مکانیک-سیار-هشت-رود": "/services/mobile-mechanic",
  "/service/باتری-به-باتری-سیار": "/services/battery-jump",
  "/service/پنچرگیری-سیار": "/services/tire-change",
  "/service/حمل-خودرو-بین-شهری": "/services/intercity-transport",

  "/نکات-ایمنی-رانندگی-در-جاده-های-کوهستان": "/blog/mountain-road-safety",
  "/نکات-ایمنی-رانندگی-در-جاده-های-کوهستان-2": "/blog/mountain-road-safety",
  "/نکات-ایمنی-رانندگی-در-جاده-های-کوهستان-3": "/blog/mountain-road-safety",
  "/چه-زمانی-به-امداد-خودرو-شبانه-روزی-نیاز": "/blog/when-you-need-roadside-help",
  "/راهنمای-انتخاب-خودروبر-کفی": "/blog/choosing-flatbed-tow",
  "/مکانیک-سیار-چه-خرابی-هایی-را-در-محل-برطرف": "/blog/what-mobile-mechanic-fixes",

  // ASCII WordPress routes (kept here so trailing slashes redirect in one hop too).
  "/wp-login.php": "/admin/login",
  "/sitemap_index.xml": "/sitemap.xml",
  "/feed": "/rss.xml",
};

/**
 * Permanent (301) redirects for invalid paths that were shared/indexed
 * externally. Kept separate from the legacy 308 table so the exact status
 * code requested for these clean-up redirects is preserved.
 */
const permanentPathRedirects: Record<string, string> = {
  "/areas/miane": "/areas/mianeh",
};

function permanentPathDestination(pathname: string): string | undefined {
  return permanentPathRedirects[pathname];
}

function legacyDestination(pathname: string): string | undefined {
  const exact = legacyRedirects[pathname];
  if (exact) return exact;

  if (pathname.startsWith("/category/")) return "/blog";
  if (pathname.startsWith("/author/")) return "/about";
  if (pathname.startsWith("/service-category/")) return "/services";
  if (pathname === "/wp-admin" || pathname.startsWith("/wp-admin/")) return "/admin";

  return undefined;
}

/**
 * Build a redirect target on the public origin. Next's standalone server
 * derives `request.url` from its internal bind address (e.g.
 * `https://localhost:3000`), so use the Host/X-Forwarded-Proto headers set by
 * the reverse proxy instead of leaking that internal origin in Location.
 */
function redirectUrl(request: NextRequest, pathname: string): URL {
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const host = forwardedHost || request.headers.get("host") || request.nextUrl.host;
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const protocol = forwardedProto || request.nextUrl.protocol.replace(/:$/, "");
  const url = new URL(pathname, `${protocol}://${host}`);
  url.search = request.nextUrl.search;
  return url;
}

export function middleware(request: NextRequest) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return NextResponse.next();
  }

  const raw = request.nextUrl.pathname;

  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    // Keep the raw pathname when it contains a malformed escape sequence.
  }

  // Normalise trailing slashes here so legacy URLs arrive at their final
  // destination in a single redirect instead of `.../ -> ... -> destination`.
  const clean = decoded.length > 1 ? decoded.replace(/\/+$/, "") : decoded;

  // Single-hop 301 for the mistyped Mianeh area slug (with or without slash).
  const permanentDestination = permanentPathDestination(clean);
  if (permanentDestination) {
    return NextResponse.redirect(redirectUrl(request, permanentDestination), 301);
  }

  const destination = legacyDestination(clean);

  if (destination) {
    return NextResponse.redirect(redirectUrl(request, destination), 308);
  }

  if (clean !== decoded) {
    return NextResponse.redirect(redirectUrl(request, clean), 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|api|images|fonts|favicon.ico|icon.svg|robots.txt|sitemap.xml|rss.xml|manifest.webmanifest).*)",
  ],
};
