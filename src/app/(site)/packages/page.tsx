import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, PhoneCall, Sparkles } from "lucide-react";
import BuyPackageButton from "@/components/BuyPackageButton";
import JsonLd from "@/components/JsonLd";
import { getPackages, getSettings } from "@/lib/data";
import { breadcrumbSchema } from "@/lib/schema";
import { telHref, whatsappHref } from "@/lib/utils";
import PersianPhone from "@/components/PersianPhone";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "پکیجهای امداد خودرو | اشتراک خدمات جادهای",
  description:
    "پکیجهای اشتراک امداد خودرو علی در هشت رود؛ شامل خدمات باتری، پنچرگیری، مکانیک سیار و حمل خودرو. برای خرید و مشاوره تماس بگیرید.",
  alternates: { canonical: "/packages" },
};

export default async function PackagesPage() {
  const [packages, settings] = await Promise.all([getPackages(), getSettings()]);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "خانه", path: "/" }, { name: "پکیجها", path: "/packages" }])} />
      <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-20">
        <div className="grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative">
          <nav className="mb-6 flex items-center gap-2 text-xs text-white/60" aria-label="مسیر صفحه">
            <Link href="/" className="hover:text-amber">خانه</Link>
            <span>/</span>
            <span className="text-white/80">پکیجها</span>
          </nav>
          <span className="inline-flex items-center gap-2 rounded-full bg-amber/15 px-4 py-1.5 text-xs font-bold text-amber">
            <Sparkles size={14} />
            اشتراک خدمات امداد
          </span>
          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">پکیجهای امداد خودرو</h1>
          <p className="mt-5 max-w-2xl leading-8 text-white/65">
            با انتخاب پکیج مناسب، در مواقع نیاز به امداد، خدمات سریعتر و با شرایط مشخص دریافت کنید. برای مشاوره و خرید تماس بگیرید.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="grid gap-5 lg:grid-cols-3">
            {packages.map((item) => (
              <div key={item.id} className={`card relative flex flex-col p-6 ${item.popular ? "border-amber ring-2 ring-amber/30" : ""}`}>
                {item.popular && (
                  <span className="absolute -top-3 right-6 rounded-full bg-amber px-3 py-1 text-[10px] font-black text-ink">
                    پیشنهاد ویژه
                  </span>
                )}
                <h2 className="text-xl font-black text-ink">{item.name}</h2>
                <p className="mt-1 text-xs font-semibold text-ink/65">{item.duration}</p>
                <p className="mt-5 text-2xl font-black text-navy">{item.price}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm leading-6 text-ink/65">
                      <CheckCircle2 size={16} className="mt-1 shrink-0 text-teal" />
                      {feature}
                    </li>
                  ))}
                </ul>
                {item.amount && item.amount > 0 ? (
                  <div className="mt-7">
                    <BuyPackageButton packageId={item.id} label="خرید آنلاین پکیج" />
                    <a
                      href={whatsappHref(settings.whatsapp, `درخواست خرید ${item.name}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline mt-2 w-full"
                    >
                      مشاوره در واتساپ
                    </a>
                  </div>
                ) : (
                  <>
                    <a href={telHref(settings.phonePrimary)} className="btn-primary mt-7 w-full">
                      <PhoneCall size={17} />
                      تماس برای خرید
                    </a>
                    <a
                      href={whatsappHref(settings.whatsapp, `درخواست خرید ${item.name}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline mt-2 w-full"
                    >
                      مشاوره در واتساپ
                    </a>
                  </>
                )}
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-xs leading-6 text-ink/65">
            پرداخت آنلاین فقط برای پکیج‌های دارای مبلغ فعال است. برای ثبت درخواست یا مشاوره، با شماره{" "}
            <PersianPhone value={settings.phonePrimary} /> تماس بگیرید.
          </p>
        </div>
      </section>
    </>
  );
}
