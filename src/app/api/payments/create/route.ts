import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { insertItem } from "@/lib/data";
import type { Payment } from "@/lib/types";

export async function POST(request: Request) {
  const merchantId = process.env.ZARINPAL_MERCHANT_ID;
  if (!merchantId) {
    return NextResponse.json(
      { error: "درگاه پرداخت هنوز پیکربندی نشده است. ZARINPAL_MERCHANT_ID را تنظیم کنید." },
      { status: 503 },
    );
  }

  const body = (await request.json().catch(() => null)) as
    | { amount?: number; description?: string; packageId?: string }
    | null;
  if (!body?.amount || body.amount < 1000) {
    return NextResponse.json({ error: "مبلغ پرداخت معتبر نیست." }, { status: 400 });
  }

  const description = body.description || "خرید پکیج امداد خودرو";
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || new URL(request.url).origin;

  const response = await fetch("https://payment.zarinpal.com/pg/v4/payment/request.json", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      merchant_id: merchantId,
      amount: body.amount,
      description,
      callback_url: process.env.ZARINPAL_CALLBACK_URL || `${baseUrl}/api/payments/verify`,
      metadata: body.packageId ? { order_id: body.packageId } : undefined,
    }),
  });

  const result = await response.json().catch(() => null);
  if (!response.ok || result?.data?.code !== 100 || !result?.data?.authority) {
    return NextResponse.json({ error: "ایجاد تراکنش ناموفق بود.", details: result }, { status: 502 });
  }

  const payment: Payment = {
    id: randomUUID(),
    authority: result.data.authority,
    amount: body.amount,
    description,
    packageId: body.packageId,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  await insertItem("payments", payment);

  return NextResponse.json({
    url: `https://payment.zarinpal.com/pg/StartPay/${result.data.authority}`,
    authority: result.data.authority,
  });
}
