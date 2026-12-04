import { NextResponse, after } from "next/server";
import { randomInt, randomUUID } from "node:crypto";
import { isAdmin } from "@/lib/auth";
import { getLeads, insertItem } from "@/lib/data";
import { notifyLead } from "@/lib/notify";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { isSameOrigin, sameOriginError } from "@/lib/http";
import { leadSchema } from "@/lib/validation";
import type { Lead } from "@/lib/types";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  }
  return NextResponse.json(await getLeads());
}

function createTrackingCode(existing: Set<string>): string {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const code = String(randomInt(100000, 1000000));
    if (!existing.has(code)) return code;
  }
  return String(Date.now()).slice(-6);
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return sameOriginError();

  const limit = rateLimit(clientKey(request, "lead"), 6, 10 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "تعداد درخواست‌ها زیاد است؛ لطفاً چند دقیقه بعد دوباره تلاش کنید." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) {
    return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (String(body.website ?? "").trim() !== "") {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "اطلاعات وارد شده معتبر نیست." },
      { status: 400 },
    );
  }

  const input = parsed.data;
  const existingCodes = new Set(
    (await getLeads())
      .map((item) => item.code)
      .filter((value): value is string => Boolean(value)),
  );

  const lead: Lead = {
    id: randomUUID(),
    code: createTrackingCode(existingCodes),
    name: input.name.slice(0, 80),
    phone: input.phone.slice(0, 20),
    service: input.service.slice(0, 100),
    message: input.message.slice(0, 1000),
    status: "new",
    createdAt: new Date().toISOString(),
    source: input.source.slice(0, 120),
    page: input.page.slice(0, 300),
    latitude: input.latitude,
    longitude: input.longitude,
  };

  await insertItem("leads", lead);
  after(() => notifyLead(lead));

  return NextResponse.json({ ok: true, id: lead.id, code: lead.code }, { status: 201 });
}
