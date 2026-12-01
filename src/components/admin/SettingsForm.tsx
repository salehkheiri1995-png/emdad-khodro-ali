"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2 } from "lucide-react";
import ImageField from "./ImageField";
import type { Settings } from "@/lib/types";

export default function SettingsForm({ initialSettings }: { initialSettings: Settings }) {
  const [form, setForm] = useState<Settings>(initialSettings);
  const [phones, setPhones] = useState(initialSettings.phones.join(", "));
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  function update<K extends keyof Settings>(key: K, value: Settings[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    setError("");
    try {
      const response = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, phones }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || "ذخیره ناموفق بود.");
      setNotice("تنظیمات با موفقیت ذخیره شد.");
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : "ذخیره ناموفق بود.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-6">
        <h1 className="text-2xl font-black text-ink">تنظیمات سایت</h1>
        <p className="mt-1 text-sm text-ink/65">اطلاعات تماس، متنهای اصلی و سئو را از اینجا مدیریت کنید.</p>
      </div>

      {notice && <p className="mb-4 rounded-xl bg-teal/10 px-4 py-3 text-sm font-semibold text-teal">{notice}</p>}
      {error && <p className="mb-4 rounded-xl bg-danger/10 px-4 py-3 text-sm font-semibold text-danger">{error}</p>}

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-5 sm:p-6">
          <h2 className="mb-4 text-lg font-black text-ink">مشخصات کسبوکار</h2>
          <div className="space-y-4">
            <div>
              <label className="label" htmlFor="businessName">نام کسبوکار</label>
              <input id="businessName" className="input" value={form.businessName} onChange={(e) => update("businessName", e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="tagline">شعار کوتاه</label>
              <input id="tagline" className="input" value={form.tagline} onChange={(e) => update("tagline", e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="manager">مدیر مجموعه</label>
              <input id="manager" className="input" value={form.manager} onChange={(e) => update("manager", e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="description">توضیح کسبوکار</label>
              <textarea id="description" rows={3} className="input resize-y" value={form.description} onChange={(e) => update("description", e.target.value)} />
            </div>
          </div>
        </section>

        <section className="card p-5 sm:p-6">
          <h2 className="mb-4 text-lg font-black text-ink">ارتباط و آدرس</h2>
          <div className="space-y-4">
            <div>
              <label className="label" htmlFor="phonePrimary">شماره اصلی</label>
              <input id="phonePrimary" dir="ltr" className="input" value={form.phonePrimary} onChange={(e) => update("phonePrimary", e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="phones">شمارههای تماس (با ویرگول جدا کنید)</label>
              <input id="phones" dir="ltr" className="input" value={phones} onChange={(e) => setPhones(e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="whatsapp">شماره واتساپ (با کد کشور)</label>
              <input id="whatsapp" dir="ltr" className="input" value={form.whatsapp} onChange={(e) => update("whatsapp", e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="email">ایمیل</label>
              <input id="email" dir="ltr" className="input" value={form.email} onChange={(e) => update("email", e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="address">آدرس</label>
              <input id="address" className="input" value={form.address} onChange={(e) => update("address", e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="hours">ساعات پاسخگویی</label>
              <input id="hours" className="input" value={form.hours} onChange={(e) => update("hours", e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="mapUrl">لینک نقشه</label>
              <input id="mapUrl" dir="ltr" className="input" value={form.mapUrl} onChange={(e) => update("mapUrl", e.target.value)} />
            </div>
          </div>
        </section>

        <section className="card p-5 sm:p-6">
          <h2 className="mb-4 text-lg font-black text-ink">تصاویر برند</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="logo">لوگو</label>
              <ImageField value={form.logo} onChange={(value) => update("logo", value)} help="لوگوی نمایش داده‌شده در هدر و سایت." />
            </div>
            <div>
              <label className="label" htmlFor="heroImage">تصویر هیرو</label>
              <ImageField value={form.heroImage} onChange={(value) => update("heroImage", value)} help="تصویر بزرگ بالای صفحه اصلی." />
            </div>
          </div>
        </section>

        <section className="card p-5 sm:p-6 lg:col-span-2">
          <h2 className="mb-4 text-lg font-black text-ink">محتوای صفحه اصلی</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="heroTitle">تیتر اصلی</label>
              <input id="heroTitle" className="input" value={form.heroTitle} onChange={(e) => update("heroTitle", e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="heroText">متن زیر تیتر</label>
              <input id="heroText" className="input" value={form.heroText} onChange={(e) => update("heroText", e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="seoTitle">عنوان سئو</label>
              <input id="seoTitle" className="input" value={form.seoTitle} onChange={(e) => update("seoTitle", e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="seoDescription">توضیح متا (۱۵۰ تا ۱۶۰ کاراکتر)</label>
              <textarea id="seoDescription" rows={2} className="input resize-y" value={form.seoDescription} onChange={(e) => update("seoDescription", e.target.value)} />
            </div>
          </div>
        </section>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button type="submit" disabled={busy} className="btn-primary disabled:opacity-60">
          {busy ? <Loader2 size={17} className="animate-spin" /> : <Check size={17} />}
          ذخیره تنظیمات
        </button>
        <p className="text-xs text-ink/65">تغییرات بلافاصله روی سایت اعمال میشود.</p>
      </div>
    </form>
  );
}
