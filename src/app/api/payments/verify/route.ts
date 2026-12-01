import { NextResponse } from "next/server";
import { getCollection, patchItem } from "@/lib/data";
import type { Payment } from "@/lib/types";

export async function GET(request: Request) {
  const merchantId = process.env.ZARINPAL_MERCHANT_ID;
  const url = new URL(request.url);
  const authority = url.searchParams.get("Authority");
  const status = url.searchParams.get("Status");
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || url.origin;

  if (!merchantId) {
    return NextResponse.redirect(`${baseUrl}/contact?payment=not-configured`);
  }
  if (status !== "OK" || !authority) {
    return NextResponse.redirect(`${baseUrl}/contact?payment=cancelled`);
  }

  const payments = await getCollection<Payment>("payments");
  const payment = payments.find((item) => item.authority === authority);
  if (!payment) {
    return NextResponse.redirect(`${baseUrl}/contact?payment=failed`);
  }

  const response = await fetch("https://payment.zarinpal.com/pg/v4/payment/verify.json", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      merchant_id: merchantId,
      amount: payment.amount,
      authority,
    }),
  });

  const result = await response.json().catch(() => null);
  const verified = response.ok && [100, 101].includes(result?.data?.code);

  await patchItem("payments", payment.id, {
    status: verified ? "paid" : "failed",
    refId: verified ? String(result.data.ref_id) : undefined,
    paidAt: verified ? new Date().toISOString() : undefined,
  });

  if (!verified) {
    return NextResponse.redirect(`${baseUrl}/contact?payment=failed`);
  }

  return NextResponse.redirect(`${baseUrl}/contact?payment=success&ref=${result.data.ref_id}`);
}
