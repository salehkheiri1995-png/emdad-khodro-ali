import { NextResponse } from "next/server";

/**
 * Same-origin guard for state-changing browser requests.
 * Browsers send `Origin` on fetch/form POSTs; curl/API clients may omit it.
 * We only reject when an Origin is present and does not match the request host.
 */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    const originUrl = new URL(origin);
    const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
    if (!host) return false;
    return originUrl.host === host;
  } catch {
    return false;
  }
}

export function sameOriginError(): NextResponse {
  return NextResponse.json({ error: "درخواست از منبع نامعتبر است." }, { status: 403 });
}

export function noStore(response: NextResponse): NextResponse {
  response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  return response;
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    request.headers.get("cf-connecting-ip") ||
    "local"
  );
}
