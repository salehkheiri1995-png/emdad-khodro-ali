"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2 } from "lucide-react";
import ImageField from "./ImageField";
import { NAV_ITEMS } from "@/lib/nav";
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
              <label className="label" htmlFor="address">آدرس نمایشی</label>
              <input id="address" className="input" value={form.address} onChange={(e) => update("address", e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="streetAddress">آدرس دقیق (خیابان/جاده)</label>
              <input id="streetAddress" className="input" value={form.streetAddress} onChange={(e) => update("streetAddress", e.target.value)} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="city">شهر</label>
                <input id="city" className="input" value={form.city} onChange={(e) => update("city", e.target.value)} />
              </div>
              <div>
                <label className="label" htmlFor="region">استان</label>
                <input id="region" className="input" value={form.region} onChange={(e) => update("region", e.target.value)} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="postalCode">کد پستی</label>
                <input id="postalCode" dir="ltr" className="input" value={form.postalCode} onChange={(e) => update("postalCode", e.target.value)} />
              </div>
              <div>
                <label className="label" htmlFor="country">کد کشور</label>
                <input id="country" dir="ltr" className="input" value={form.country} onChange={(e) => update("country", e.target.value)} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="latitude">عرض جغرافیایی</label>
                <input id="latitude" dir="ltr" className="input" value={form.latitude} onChange={(e) => update("latitude", e.target.value)} placeholder="37.4758" />
              </div>
              <div>
                <label className="label" htmlFor="longitude">طول جغرافیایی</label>
                <input id="longitude" dir="ltr" className="input" value={form.longitude} onChange={(e) => update("longitude", e.target.value)} placeholder="47.0508" />
              </div>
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
          <h2 className="mb-4 text-lg font-black text-ink">شبکه‌های اجتماعی، سئو و اندازه‌گیری</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="instagram">لینک اینستاگرام</label>
              <input id="instagram" dir="ltr" className="input" value={form.instagram} onChange={(e) => update("instagram", e.target.value)} placeholder="https://instagram.com/..." />
            </div>
            <div>
              <label className="label" htmlFor="telegram">لینک تلگرام</label>
              <input id="telegram" dir="ltr" className="input" value={form.telegram} onChange={(e) => update("telegram", e.target.value)} placeholder="https://t.me/..." />
            </div>
            <div>
              <label className="label" htmlFor="reviewUrl">لینک ثبت نظر / بلد</label>
              <input id="reviewUrl" dir="ltr" className="input" value={form.reviewUrl} onChange={(e) => update("reviewUrl", e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="priceRange">بازه قیمت (اسکیما)</label>
              <input id="priceRange" className="input" value={form.priceRange} onChange={(e) => update("priceRange", e.target.value)} placeholder="از ۵۰۰,۰۰۰ تومان" />
            </div>
            <div>
              <label className="label" htmlFor="foundingYear">سال شروع فعالیت</label>
              <input id="foundingYear" dir="ltr" className="input" value={form.foundingYear} onChange={(e) => update("foundingYear", e.target.value)} placeholder="1395" />
            </div>
            <div>
              <label className="label" htmlFor="googleSiteVerification">کد تأیید Google Search Console</label>
              <input id="googleSiteVerification" dir="ltr" className="input" value={form.googleSiteVerification} onChange={(e) => update("googleSiteVerification", e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="gaMeasurementId">شناسه GA4</label>
              <input id="gaMeasurementId" dir="ltr" className="input" value={form.gaMeasurementId} onChange={(e) => update("gaMeasurementId", e.target.value)} placeholder="G-XXXXXXXXXX" />
            </div>
            <div>
              <label className="label" htmlFor="gtmId">شناسه Google Tag Manager</label>
              <input id="gtmId" dir="ltr" className="input" value={form.gtmId} onChange={(e) => update("gtmId", e.target.value)} placeholder="GTM-XXXXXXX" />
            </div>
            <div className="sm:col-span-2">
              <label className="label" htmlFor="sameAs">لینک‌های تأیید هویت (با ویرگول جدا کنید)</label>
              <input
                id="sameAs"
                dir="ltr"
                className="input"
                value={(form.sameAs ?? []).join(", ")}
                onChange={(e) =>
                  update(
                    "sameAs",
                    e.target.value
                      .split(/[,،]/)
                      .map((item) => item.trim())
                      .filter(Boolean),
                  )
                }
                placeholder="https://balad.ir/..., https://behtarino.com/..."
              />
            </div>
          </div>
        </section>

        <section className="card p-5 sm:p-6 lg:col-span-2">
          <h2 className="mb-1 text-lg font-black text-ink">منوی سایت</h2>
          <p className="mb-4 text-xs leading-6 text-ink/60">
            هر آیتم را می‌توانید از هدر و فوتر فعال یا غیرفعال کنید. صفحهٔ آن همچنان با لینک مستقیم در دسترس می‌ماند.
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {NAV_ITEMS.map((item) => {
              const visible = !(form.hiddenNav ?? []).includes(item.key);
              return (
                <label
                  key={item.key}
                  className="flex items-center justify-between gap-3 rounded-xl border border-ink/10 px-4 py-3 text-sm font-bold text-ink/75"
                >
                  <span>{item.label}</span>
                  <span className="flex items-center gap-2">
                    <span className={`text-[10px] font-black ${visible ? "text-teal" : "text-danger"}`}>
                      {visible ? "فعال" : "غیرفعال"}
                    </span>
                    <input
                      type="checkbox"
                      checked={visible}
                      onChange={(event) => {
                        const current = form.hiddenNav ?? [];
                        update(
                          "hiddenNav",
                          event.target.checked
                            ? current.filter((key) => key !== item.key)
                            : [...current, item.key],
                        );
                      }}
                      className="h-4 w-4 accent-amber"
                    />
                  </span>
                </label>
              );
            })}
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
