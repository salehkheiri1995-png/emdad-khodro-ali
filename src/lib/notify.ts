import type { Lead } from "./types";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatLead(lead: Lead): string {
  const mapUrl =
    lead.latitude !== undefined && lead.longitude !== undefined
      ? `https://maps.google.com/?q=${lead.latitude},${lead.longitude}`
      : "";
  return [
    "🚨 درخواست امداد جدید",
    lead.code ? `کد رهگیری: ${lead.code}` : "",
    `نام: ${lead.name}`,
    `تلفن: ${lead.phone}`,
    `خدمت: ${lead.service || "نامشخص"}`,
    `توضیح: ${lead.message}`,
    mapUrl ? `موقعیت: ${mapUrl}` : "",
    lead.page ? `صفحه: ${lead.page}` : "",
    lead.source ? `منبع: ${lead.source}` : "",
    `زمان: ${new Date(lead.createdAt).toLocaleString("fa-IR")}`,
  ]
    .filter(Boolean)
    .join("\n");
}

async function sendTelegram(lead: Lead): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) return;

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: formatLead(lead),
      disable_web_page_preview: true,
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`Telegram notification failed: ${response.status}`);
  }
}

async function sendResendEmail(lead: Lead): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.LEAD_NOTIFICATION_EMAIL?.trim();
  const from = process.env.LEAD_FROM_EMAIL?.trim() || "onboarding@resend.dev";
  if (!apiKey || !to) return;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `درخواست امداد جدید — ${lead.name}`,
      html: `
        <div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;line-height:1.9">
          <h2>درخواست امداد جدید</h2>
          ${lead.code ? `<p><strong>کد رهگیری:</strong> ${escapeHtml(lead.code)}</p>` : ""}
          <p><strong>نام:</strong> ${escapeHtml(lead.name)}</p>
          <p><strong>تلفن:</strong> ${escapeHtml(lead.phone)}</p>
          <p><strong>خدمت:</strong> ${escapeHtml(lead.service || "نامشخص")}</p>
          <p><strong>توضیح:</strong> ${escapeHtml(lead.message)}</p>
          ${
            lead.latitude !== undefined && lead.longitude !== undefined
              ? `<p><strong>موقعیت:</strong> <a href="https://maps.google.com/?q=${lead.latitude},${lead.longitude}">مشاهده روی نقشه</a></p>`
              : ""
          }
          ${lead.page ? `<p><strong>صفحه:</strong> ${escapeHtml(lead.page)}</p>` : ""}
          ${lead.source ? `<p><strong>منبع:</strong> ${escapeHtml(lead.source)}</p>` : ""}
          <p><strong>زمان:</strong> ${escapeHtml(new Date(lead.createdAt).toLocaleString("fa-IR"))}</p>
        </div>
      `,
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`Email notification failed: ${response.status}`);
  }
}

async function sendWebhook(lead: Lead): Promise<void> {
  const url = process.env.LEAD_WEBHOOK_URL?.trim();
  if (!url) return;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`Webhook notification failed: ${response.status}`);
  }
}

/**
 * Best-effort notifications. A failed notification must never lose the lead:
 * the lead is already stored in SQLite before this function runs.
 */
export async function notifyLead(lead: Lead): Promise<void> {
  const results = await Promise.allSettled([
    sendTelegram(lead),
    sendResendEmail(lead),
    sendWebhook(lead),
  ]);

  for (const result of results) {
    if (result.status === "rejected") {
      console.error("[lead-notify]", result.reason);
    }
  }
}
