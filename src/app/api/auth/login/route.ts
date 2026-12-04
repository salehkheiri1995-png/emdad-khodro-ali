import { NextResponse } from "next/server";
import { checkPassword, isAuthConfigured, setSession } from "@/lib/auth";
import { isSameOrigin, sameOriginError } from "@/lib/http";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { loginSchema } from "@/lib/validation";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return sameOriginError();

  if (!isAuthConfigured()) {
    return NextResponse.json(
      { error: "ورود پنل پیکربندی نشده است. ADMIN_PASSWORD یا ADMIN_PASSWORD_HASH را تنظیم کنید." },
      { status: 503 },
    );
  }

  const limit = rateLimit(clientKey(request, "login"), 8, 10 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "تلاش‌های ورود بیش از حد مجاز است؛ چند دقیقه بعد دوباره امتحان کنید." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success || !checkPassword(parsed.data.password)) {
    return NextResponse.json({ error: "رمز عبور اشتباه است." }, { status: 401 });
  }

  try {
    await setSession();
  } catch (error) {
    console.error("[auth] session failed", error);
    return NextResponse.json(
      { error: "پیکربندی امنیتی سرور کامل نیست. AUTH_SECRET را تنظیم کنید." },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true });
}
