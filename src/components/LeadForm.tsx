"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import type { Service } from "@/lib/types";

export default function LeadForm({ services, compact = false }: { services: Service[]; compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const rawPhone = String(data.get("phone") ?? "");
    const phone = rawPhone
      .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
      .replace(/[^\d+]/g, "");

    const source =
      new URLSearchParams(window.location.search).get("utm_source") ||
      (document.referrer ? new URL(document.referrer).hostname : "");

    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone,
          service: data.get("service"),
          message: data.get("message"),
          website: data.get("website"),
          source,
          page: window.location.pathname,
        }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || "خطایی رخ داد");
      setStatus("success");
      setMessage("درخواست شما ثبت شد؛ به زودی با شما تماس می‌گیریم.");
      form.reset();
      const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
      gtag?.("event", "generate_lead", {
        service: String(data.get("service") ?? ""),
        page_location: window.location.href,
      });
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "خطایی رخ داد");
    }
  }

  if (status === "success") {
    return (
      <div className="card flex items-start gap-4 p-6" role="status" aria-live="polite">
        <CheckCircle2 className="shrink-0 text-teal" size={28} />
        <div>
          <p className="font-bold text-ink">{message}</p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-2 text-sm font-bold text-navy underline underline-offset-4"
          >
            ثبت درخواست جدید
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? "space-y-4" : "card space-y-4 p-6 sm:p-8"}>
      {!compact && (
        <div>
          <h3 className="text-xl font-black text-ink">درخواست تماس</h3>
          <p className="mt-1 text-sm text-ink/65">مشخصات خود را ثبت کنید؛ در سریع‌ترین زمان با شما تماس می‌گیریم.</p>
        </div>
      )}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="lead-website">وب‌سایت</label>
        <input id="lead-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="lead-name">نام و نام خانوادگی *</label>
          <input
            id="lead-name"
            name="name"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            className="input"
            placeholder="مثال: احمد محمدی"
          />
        </div>
        <div>
          <label className="label" htmlFor="lead-phone">شماره موبایل *</label>
          <input
            id="lead-phone"
            name="phone"
            required
            inputMode="tel"
            autoComplete="tel"
            className="input"
            dir="ltr"
            placeholder="۰۹۱۴۷۵۹۶۰۲۰"
            maxLength={16}
          />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="lead-service">نوع خدمت</label>
        <select id="lead-service" name="service" className="input" defaultValue="">
          <option value="">انتخاب خدمت (اختیاری)</option>
          {services.map((service) => (
            <option key={service.id} value={service.title}>{service.title}</option>
          ))}
          <option value="سایر">سایر موارد</option>
        </select>
      </div>
      <div>
        <label className="label" htmlFor="lead-message">توضیح کوتاه *</label>
        <textarea
          id="lead-message"
          name="message"
          required
          minLength={5}
          maxLength={1000}
          rows={compact ? 3 : 4}
          className="input resize-y"
          placeholder="موقعیت خودرو و شرح خرابی را بیان کنید"
        />
      </div>
      <label className="flex items-start gap-2 text-[11px] leading-5 text-ink/65">
        <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 accent-amber" />
        <span>
          با ثبت درخواست، با تماس تلفنی برای هماهنگی امداد موافقم و{" "}
          <a href="/privacy" className="font-bold text-navy underline underline-offset-4">
            حریم خصوصی
          </a>{" "}
          را می‌پذیرم.
        </span>
      </label>
      <div aria-live="polite">
        {status === "error" && <p className="text-sm font-semibold text-danger">{message}</p>}
      </div>
      <button type="submit" disabled={status === "loading"} className="btn-primary w-full disabled:opacity-60">
        {status === "loading" ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
        {status === "loading" ? "درحال ثبت..." : "ارسال درخواست"}
      </button>
    </form>
  );
}
