"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

export default function JoinForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const phone = String(data.get("phone") ?? "")
      .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
      .replace(/[^\d+]/g, "");

    const details = [
      `شهر/منطقه: ${String(data.get("city") ?? "").trim()}`,
      `نوع خودرو/تجهیزات: ${String(data.get("vehicle") ?? "").trim()}`,
      `سابقه: ${String(data.get("experience") ?? "").trim()}`,
      String(data.get("message") ?? "").trim() ? `توضیحات: ${String(data.get("message")).trim()}` : "",
    ]
      .filter(Boolean)
      .join(" | ");

    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone,
          service: "همکاری امدادگر",
          message: details,
          website: data.get("website"),
          source: "technician-form",
          page: window.location.pathname,
        }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || "ثبت درخواست ناموفق بود.");
      setStatus("success");
      setMessage("درخواست همکاری شما ثبت شد؛ در صورت تطابق، با شما تماس می‌گیریم.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "ثبت درخواست ناموفق بود.");
    }
  }

  if (status === "success") {
    return (
      <div className="card flex items-start gap-4 p-6 sm:p-8" role="status" aria-live="polite">
        <CheckCircle2 className="shrink-0 text-teal" size={28} />
        <div>
          <p className="font-black text-ink">{message}</p>
          <p className="mt-2 text-sm leading-7 text-ink/65">
            اطلاعات شما در پنل مدیریت ثبت شد. برای هماهنگی، تماس تلفنی برقرار می‌شود.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-3 text-sm font-bold text-navy underline underline-offset-4"
          >
            ثبت درخواست جدید
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4 p-6 sm:p-8">
      <div>
        <h2 className="text-xl font-black text-ink">ثبت‌نام امدادگر / همکار</h2>
        <p className="mt-1 text-sm leading-7 text-ink/65">
          اگر خودروبر، یدک‌کش، مکانیک سیار یا امدادگر باتری/پنچرگیری هستید، اطلاعات خود را ثبت کنید.
        </p>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="join-website">وب‌سایت</label>
        <input id="join-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="join-name">نام و نام خانوادگی *</label>
          <input id="join-name" name="name" required minLength={2} maxLength={80} className="input" autoComplete="name" />
        </div>
        <div>
          <label className="label" htmlFor="join-phone">شماره موبایل *</label>
          <input id="join-phone" name="phone" required inputMode="tel" dir="ltr" maxLength={16} className="input" autoComplete="tel" placeholder="۰۹۱۴۷۵۹۶۰۲۰" />
        </div>
        <div>
          <label className="label" htmlFor="join-city">شهر / منطقه فعالیت *</label>
          <input id="join-city" name="city" required maxLength={120} className="input" placeholder="مثال: هشترود" />
        </div>
        <div>
          <label className="label" htmlFor="join-vehicle">نوع خودرو / تجهیزات *</label>
          <select id="join-vehicle" name="vehicle" required className="input" defaultValue="">
            <option value="">انتخاب کنید</option>
            <option value="خودروبر کفی">خودروبر کفی</option>
            <option value="یدک‌کش / جرثقیل">یدک‌کش / جرثقیل</option>
            <option value="مکانیک سیار">مکانیک سیار</option>
            <option value="باتری به باتری">باتری به باتری</option>
            <option value="پنچرگیری سیار">پنچرگیری سیار</option>
            <option value="سایر">سایر</option>
          </select>
        </div>
      </div>

      <div>
        <label className="label" htmlFor="join-experience">سابقه کار *</label>
        <select id="join-experience" name="experience" required className="input" defaultValue="">
          <option value="">انتخاب کنید</option>
          <option value="کمتر از ۱ سال">کمتر از ۱ سال</option>
          <option value="۱ تا ۳ سال">۱ تا ۳ سال</option>
          <option value="۳ تا ۵ سال">۳ تا ۵ سال</option>
          <option value="بیش از ۵ سال">بیش از ۵ سال</option>
        </select>
      </div>

      <div>
        <label className="label" htmlFor="join-message">توضیحات (اختیاری)</label>
        <textarea id="join-message" name="message" rows={4} maxLength={600} className="input resize-y" placeholder="شماره تماس جایگزین، محدوده فعالیت، تجهیزات ویژه و…" />
      </div>

      <label className="flex items-start gap-2 text-[11px] leading-5 text-ink/65">
        <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-amber" />
        <span>
          اطلاعات من برای بررسی همکاری در اختیار امداد خودرو هشترود قرار گیرد و{" "}
          <a href="/privacy" className="font-bold text-navy underline underline-offset-4">حریم خصوصی</a>{" "}
          را می‌پذیرم.
        </span>
      </label>

      <div aria-live="polite">
        {status === "error" && <p className="text-sm font-semibold text-danger">{message}</p>}
      </div>

      <button type="submit" disabled={status === "loading"} className="btn-primary w-full disabled:opacity-60">
        {status === "loading" ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
        {status === "loading" ? "در حال ثبت..." : "ثبت درخواست همکاری"}
      </button>
    </form>
  );
}
