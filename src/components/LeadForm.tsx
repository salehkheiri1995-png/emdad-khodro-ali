"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, MapPin, Send } from "lucide-react";
import type { Service } from "@/lib/types";

type Location = { lat: number; lng: number };

export default function LeadForm({ services, compact = false }: { services: Service[]; compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [trackingCode, setTrackingCode] = useState("");
  const [location, setLocation] = useState<Location | null>(null);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState("");

  function captureLocation() {
    if (!("geolocation" in navigator)) {
      setLocationError("مرورگر شما از دریافت موقعیت پشتیبانی نمی‌کند.");
      return;
    }

    setLocating(true);
    setLocationError("");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: Number(position.coords.latitude.toFixed(6)),
          lng: Number(position.coords.longitude.toFixed(6)),
        });
        setLocating(false);
      },
      () => {
        setLocationError("دریافت موقعیت ممکن نشد؛ لطفاً دسترسی موقعیت را فعال کنید یا آدرس را در توضیح بنویسید.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  }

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
          latitude: location?.lat,
          longitude: location?.lng,
        }),
      });
      const result = (await response.json()) as { error?: string; code?: string };
      if (!response.ok) throw new Error(result.error || "خطایی رخ داد");
      setStatus("success");
      setTrackingCode(result.code ?? "");
      setMessage("درخواست شما ثبت شد؛ به زودی با شما تماس می‌گیریم.");
      form.reset();
      setLocation(null);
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
      <div className="card p-6" role="status" aria-live="polite">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="shrink-0 text-teal" size={28} />
          <div>
            <p className="font-bold text-ink">{message}</p>
            {trackingCode && (
              <div className="mt-4 rounded-xl bg-mist p-4">
                <p className="text-xs font-bold text-ink/60">کد رهگیری درخواست شما</p>
                <p className="mt-1 text-2xl font-black tracking-[0.35em] text-navy" dir="ltr">
                  {trackingCode}
                </p>
                <p className="mt-2 text-[11px] leading-5 text-ink/60">
                  این کد را نگه دارید؛ با آن و شماره موبایل می‌توانید وضعیت درخواست را پیگیری کنید.
                </p>
                <Link
                  href={`/track?code=${trackingCode}`}
                  className="btn-outline mt-3 w-full"
                >
                  پیگیری وضعیت درخواست
                </Link>
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setTrackingCode("");
              }}
              className="mt-3 text-sm font-bold text-navy underline underline-offset-4"
            >
              ثبت درخواست جدید
            </button>
          </div>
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

      <div className="rounded-xl border border-dashed border-ink/15 p-3">
        <button
          type="button"
          onClick={captureLocation}
          disabled={locating}
          className="inline-flex items-center gap-2 text-xs font-bold text-navy disabled:opacity-60"
        >
          {locating ? <Loader2 size={15} className="animate-spin" /> : <MapPin size={15} />}
          {location ? "موقعیت شما ثبت شد" : locating ? "در حال دریافت موقعیت..." : "دریافت موقعیت من (اختیاری)"}
        </button>
        {location && (
          <a
            href={`https://maps.google.com/?q=${location.lat},${location.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block text-[11px] font-bold text-teal underline underline-offset-4"
            dir="ltr"
          >
            {location.lat}, {location.lng}
          </a>
        )}
        {locationError && <p className="mt-2 text-[11px] leading-5 text-danger">{locationError}</p>}
        {!location && !locationError && (
          <p className="mt-2 text-[11px] leading-5 text-ink/55">
            با ثبت موقعیت، اعزام امدادگر سریع‌تر و دقیق‌تر انجام می‌شود.
          </p>
        )}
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
