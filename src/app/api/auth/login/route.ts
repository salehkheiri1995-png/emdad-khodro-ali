import { NextResponse } from "next/server";
import { checkPassword, setSession } from "@/lib/auth";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const limit = rateLimit(clientKey(request, "login"), 8, 10 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "تلاش‌های ورود بیش از حد مجاز است؛ چند دقیقه بعد دوباره امتحان کنید." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const body = (await request.json().catch(() => null)) as { password?: string } | null;
  if (!body?.password || !checkPassword(body.password)) {
    return NextResponse.json({ error: "رمز عبور اشتباه است." }, { status: 401 });
  }
  await setSession();
  return NextResponse.json({ ok: true });
}
