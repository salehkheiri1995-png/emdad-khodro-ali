import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { isAdmin } from "@/lib/auth";
import { getLeads, insertItem } from "@/lib/data";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import type { Lead } from "@/lib/types";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  }
  return NextResponse.json(await getLeads());
}

export async function POST(request: Request) {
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

  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "")
    .trim()
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));
  const service = String(body.service ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (name.length < 2) {
    return NextResponse.json({ error: "نام را کامل وارد کنید." }, { status: 400 });
  }
  if (!/^[0-9+\s-]{10,14}$/.test(phone)) {
    return NextResponse.json({ error: "شماره تماس معتبر وارد کنید." }, { status: 400 });
  }
  if (message.length < 5) {
    return NextResponse.json({ error: "توضیح کوتاه خرابی را وارد کنید." }, { status: 400 });
  }

  const lead: Lead = {
    id: randomUUID(),
    name: name.slice(0, 80),
    phone: phone.slice(0, 20),
    service: service.slice(0, 100),
    message: message.slice(0, 1000),
    status: "new",
    createdAt: new Date().toISOString(),
  };

  await insertItem("leads", lead);
  return NextResponse.json({ ok: true, id: lead.id }, { status: 201 });
}
