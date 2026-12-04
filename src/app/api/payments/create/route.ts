import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getPackages, insertItem } from "@/lib/data";
import { isSameOrigin, sameOriginError } from "@/lib/http";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { paymentCreateSchema } from "@/lib/validation";
import type { Payment } from "@/lib/types";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return sameOriginError();

  const limit = rateLimit(clientKey(request, "payment"), 10, 60 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "تعداد درخواست پرداخت زیاد است؛ کمی بعد دوباره تلاش کنید." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const merchantId = process.env.ZARINPAL_MERCHANT_ID?.trim();
  if (!merchantId) {
    return NextResponse.json(
      { error: "درگاه پرداخت هنوز پیکربندی نشده است. ZARINPAL_MERCHANT_ID را تنظیم کنید." },
      { status: 503 },
    );
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const parsed = paymentCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "مبلغ یا اطلاعات پرداخت معتبر نیست." }, { status: 400 });
  }

  const input = parsed.data;
  let amount = input.amount ?? 0;

  // Never trust a client-supplied amount for a known package.
  if (input.packageId) {
    const packages = await getPackages();
    const selected = packages.find((item) => item.id === input.packageId);
    if (selected?.amount && selected.amount > 0) {
      amount = selected.amount;
    }
  }

  if (!amount || amount < 1000) {
    return NextResponse.json({ error: "مبلغ پرداخت معتبر نیست." }, { status: 400 });
  }

  const description = input.description || "خرید پکیج امداد خودرو";
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || new URL(request.url).origin;

  const response = await fetch("https://payment.zarinpal.com/pg/v4/payment/request.json", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      merchant_id: merchantId,
      amount,
      description,
      callback_url: process.env.ZARINPAL_CALLBACK_URL || `${baseUrl}/api/payments/verify`,
      metadata: input.packageId ? { order_id: input.packageId } : undefined,
    }),
  });

  const result = await response.json().catch(() => null);
  if (!response.ok || result?.data?.code !== 100 || !result?.data?.authority) {
    return NextResponse.json({ error: "ایجاد تراکنش ناموفق بود.", details: result }, { status: 502 });
  }

  const payment: Payment = {
    id: randomUUID(),
    authority: result.data.authority,
    amount,
    description,
    packageId: input.packageId,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  await insertItem("payments", payment);

  return NextResponse.json({
    url: `https://payment.zarinpal.com/pg/StartPay/${result.data.authority}`,
    authority: result.data.authority,
  });
}
