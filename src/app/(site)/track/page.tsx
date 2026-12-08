import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock3, MapPin } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import TrackForm from "@/components/TrackForm";
import { getSettings } from "@/lib/data";
import { breadcrumbSchema } from "@/lib/schema";
import { displayPhone } from "@/lib/utils";

export const metadata: Metadata = {
  title: "پیگیری درخواست امداد خودرو",
  description:
    "با کد رهگیری و شماره موبایل، وضعیت درخواست امداد خودرو هشترود را پیگیری کنید.",
  alternates: { canonical: "/track" },
  robots: { index: false, follow: true },
};

type Props = { searchParams: Promise<{ code?: string }> };

export default async function TrackPage({ searchParams }: Props) {
  const [{ code }, settings] = await Promise.all([searchParams, getSettings()]);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "خانه", path: "/" },
          { name: "پیگیری درخواست", path: "/track" },
        ])}
      />
      <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-20">
        <div className="grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative">
          <nav className="mb-6 flex items-center gap-2 text-xs text-white/60" aria-label="مسیر صفحه">
            <Link href="/" className="hover:text-amber">خانه</Link>
            <span>/</span>
            <span className="text-white/80">پیگیری درخواست</span>
          </nav>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-amber">
            <Clock3 size={14} />
            وضعیت لحظه‌ای درخواست
          </span>
          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
            درخواست امداد خود را پیگیری کنید
          </h1>
          <p className="mt-5 max-w-2xl leading-8 text-white/65">
            کد رهگیری هنگام ثبت درخواست به شما نمایش داده می‌شود. با وارد کردن آن و شماره موبایل،
            آخرین وضعیت درخواست را ببینید.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <TrackForm initialCode={code ?? ""} phonePrimary={settings.phonePrimary} />

          <div className="space-y-5">
            <div className="card p-6">
              <h2 className="flex items-center gap-2 text-lg font-black text-ink">
                <CheckCircle2 size={19} className="text-teal" />
                کد رهگیری را کجا پیدا کنم؟
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-ink/65">
                <li>پس از ثبت موفق فرم درخواست، کد ۶ رقمی روی صفحه نمایش داده می‌شود.</li>
                <li>این کد در پیام اطلاع‌رسانی تلگرام/ایمیل مدیر هم ثبت می‌شود.</li>
                <li>اگر کد را ندارید، با شماره امداد تماس بگیرید تا برایتان بررسی شود.</li>
              </ul>
            </div>

            <div className="card p-6">
              <h2 className="flex items-center gap-2 text-lg font-black text-ink">
                <MapPin size={19} className="text-amber-700" />
                تماس مستقیم
              </h2>
              <p className="mt-3 text-sm leading-7 text-ink/65">
                برای پیگیری فوری یا شرایط اضطراری، تماس تلفنی سریع‌ترین راه است.
              </p>
              <a href={`tel:${settings.phonePrimary}`} className="btn-primary mt-4 w-full">
                <Clock3 size={17} />
                تماس فوری: <span dir="ltr">{displayPhone(settings.phonePrimary)}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
