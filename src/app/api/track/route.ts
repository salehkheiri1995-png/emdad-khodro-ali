import { NextResponse } from "next/server";
import { getLeads } from "@/lib/data";
import { isSameOrigin, sameOriginError } from "@/lib/http";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { trackSchema } from "@/lib/validation";

/**
 * Public, minimal status lookup. Requires both the tracking code and the phone
 * number used when the request was submitted, so a code alone cannot reveal
 * anyone else's request.
 */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return sameOriginError();

  const limit = rateLimit(clientKey(request, "track"), 12, 10 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "تعداد تلاش‌ها زیاد است؛ چند دقیقه بعد دوباره امتحان کنید." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const parsed = trackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "اطلاعات وارد شده معتبر نیست." },
      { status: 400 },
    );
  }

  const { code, phone } = parsed.data;
  const leads = await getLeads();
  const lead = leads.find((item) => item.code === code && item.phone === phone);

  if (!lead) {
    return NextResponse.json(
      { error: "درخواستی با این کد رهگیری و شماره تماس پیدا نشد." },
      { status: 404 },
    );
  }

  return NextResponse.json({
    code: lead.code,
    status: lead.status,
    service: lead.service,
    createdAt: lead.createdAt,
    updatedAt: lead.updatedAt ?? lead.createdAt,
  });
}
