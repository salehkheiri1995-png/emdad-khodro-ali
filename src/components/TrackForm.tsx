"use client";

import { useState } from "react";
import { CheckCircle2, Clock3, Loader2, PhoneCall, Search, ShieldCheck } from "lucide-react";
import { cn, formatDate, telHref } from "@/lib/utils";
import type { LeadStatus } from "@/lib/types";

type TrackResult = {
  code: string;
  status: LeadStatus;
  service: string;
  createdAt: string;
  updatedAt: string;
};

const steps: Array<{ value: LeadStatus; title: string; text: string }> = [
  { value: "new", title: "ثبت شد", text: "درخواست شما ثبت شده و در صف بررسی است." },
  { value: "contacted", title: "در حال هماهنگی", text: "همکاران ما در حال تماس و اعزام هستند." },
  { value: "done", title: "انجام شد", text: "خدمت امداد انجام شده است." },
];

const statusIndex: Record<LeadStatus, number> = { new: 0, contacted: 1, done: 2 };

export default function TrackForm({
  initialCode = "",
  phonePrimary,
}: {
  initialCode?: string;
  phonePrimary: string;
}) {
  const [code, setCode] = useState(initialCode);
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<TrackResult | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, phone }),
      });
      const payload = (await response.json()) as TrackResult & { error?: string };
      if (!response.ok) throw new Error(payload.error || "پیگیری درخواست ناموفق بود.");
      setResult(payload);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "پیگیری درخواست ناموفق بود.");
    } finally {
      setBusy(false);
    }
  }

  if (result) {
    const active = statusIndex[result.status] ?? 0;
    return (
      <div className="card p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold text-ink/60">کد رهگیری</p>
            <p className="mt-1 text-2xl font-black tracking-widest text-navy" dir="ltr">
              {result.code}
            </p>
          </div>
          <span className="rounded-full bg-amber/15 px-4 py-2 text-xs font-black text-ink">
            {steps[active]?.title}
          </span>
        </div>

        <div className="mt-6 space-y-4">
          {steps.map((step, index) => {
            const done = index <= active;
            return (
              <div key={step.value} className="flex gap-3">
                <span
                  className={cn(
                    "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                    done ? "bg-teal text-white" : "bg-mist text-ink/40",
                  )}
                >
                  {done ? <CheckCircle2 size={17} /> : <Clock3 size={17} />}
                </span>
                <div>
                  <p className={cn("text-sm font-black", done ? "text-ink" : "text-ink/45")}>
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-6 text-ink/60">{step.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        <dl className="mt-6 grid gap-3 rounded-xl bg-mist p-4 text-xs sm:grid-cols-2">
          <div>
            <dt className="font-bold text-ink/55">خدمت درخواستی</dt>
            <dd className="mt-1 font-bold text-ink">{result.service || "نامشخص"}</dd>
          </div>
          <div>
            <dt className="font-bold text-ink/55">تاریخ ثبت</dt>
            <dd className="mt-1 font-bold text-ink">{formatDate(result.createdAt)}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-2">
          <a href={telHref(phonePrimary)} className="btn-primary">
            <PhoneCall size={17} />
            تماس برای پیگیری
          </a>
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setPhone("");
              setError("");
            }}
            className="btn-outline"
          >
            <Search size={17} />
            پیگیری درخواست دیگر
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4 p-6 sm:p-8">
      <div>
        <h2 className="text-xl font-black text-ink">پیگیری درخواست امداد</h2>
        <p className="mt-1 text-sm leading-7 text-ink/65">
          کد رهگیری و شماره موبایلی که هنگام ثبت درخواست وارد کردید را بنویسید.
        </p>
      </div>

      <div>
        <label className="label" htmlFor="track-code">کد رهگیری ۶ رقمی</label>
        <input
          id="track-code"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          required
          inputMode="numeric"
          maxLength={6}
          dir="ltr"
          className="input text-center text-lg font-black tracking-[0.4em]"
          placeholder="123456"
          autoComplete="one-time-code"
        />
      </div>

      <div>
        <label className="label" htmlFor="track-phone">شماره موبایل ثبت‌شده</label>
        <input
          id="track-phone"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          required
          inputMode="tel"
          dir="ltr"
          maxLength={16}
          className="input"
          placeholder="۰۹۱۴۷۵۹۶۰۲۰"
          autoComplete="tel"
        />
      </div>

      {error && <p className="text-sm font-semibold text-danger">{error}</p>}

      <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-60">
        {busy ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
        {busy ? "در حال بررسی..." : "مشاهده وضعیت"}
      </button>

      <p className="flex items-start gap-2 text-[11px] leading-5 text-ink/60">
        <ShieldCheck size={15} className="mt-0.5 shrink-0 text-teal" />
        برای حفظ حریم خصوصی، هم کد رهگیری و هم شماره تماس باید با درخواست اصلی یکسان باشند.
      </p>
    </form>
  );
}
