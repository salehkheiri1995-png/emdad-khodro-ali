import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MapPin, PhoneCall } from "lucide-react";
import CoverageMap from "@/components/CoverageMap";
import JsonLd from "@/components/JsonLd";
import PersianPhone from "@/components/PersianPhone";
import { getAreas, getSettings } from "@/lib/data";
import { breadcrumbSchema } from "@/lib/schema";
import { telHref } from "@/lib/utils";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "مناطق تحت پوشش امداد خودرو در هشترود و اطراف",
  description:
    "امداد خودرو در هشترود، آزادراه پیامبر اعظم، میانه، مراغه، نظرکهریزی، چارایماق، بستان‌آباد و قره چمن؛ خدمات خودروبر، یدک‌کش و مکانیک سیار شبانه‌روزی.",
  alternates: { canonical: "/areas" },
};

export default async function AreasPage() {
  const [settings, areas] = await Promise.all([getSettings(), getAreas()]);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "خانه", path: "/" },
          { name: "مناطق تحت پوشش", path: "/areas" },
        ])}
      />

      <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-20">
        <div className="grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative">
          <nav className="mb-6 flex items-center gap-2 text-xs text-white/60" aria-label="مسیر صفحه">
            <Link href="/" className="hover:text-amber">خانه</Link>
            <span>/</span>
            <span className="text-white/80">مناطق تحت پوشش</span>
          </nav>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-amber">
            <MapPin size={14} />
            پوشش محلی و جاده‌ای
          </span>
          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
            مناطق تحت پوشش امداد خودرو هشترود
          </h1>
          <p className="mt-5 max-w-2xl leading-8 text-white/65">
            اعزام شبانه‌روزی خودروبر، یدک‌کش، مکانیک سیار، باتری به باتری و پنچرگیری در
            هشترود و مسیرهای اطراف. برای هماهنگی سریع، منطقه و نوع خرابی را هنگام تماس اعلام کنید.
          </p>
          <a href={telHref(settings.phonePrimary)} className="btn-primary mt-8">
            <PhoneCall size={18} />
            تماس فوری <PersianPhone value={settings.phonePrimary} />
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((area) => (
              <Link
                key={area.id}
                href={`/areas/${area.slug}`}
                className="card group flex flex-col p-6 transition-all hover:-translate-y-1 hover:border-amber/40 hover:shadow-float"
              >
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy/5 text-navy transition-colors group-hover:bg-amber group-hover:text-ink">
                  <MapPin size={22} />
                </span>
                <h2 className="text-lg font-black text-ink">امداد خودرو در {area.name}</h2>
                <p className="mt-2 flex-1 text-sm leading-7 text-ink/70">{area.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-navy group-hover:text-ink">
                  مشاهده جزئیات منطقه
                  <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-ink p-6 text-white sm:p-8">
            <h2 className="text-xl font-black">منطقه شما در لیست نیست؟</h2>
            <p className="mt-2 text-sm leading-7 text-white/65">
              اگر در مسیرهای اطراف هشترود، آزادراه پیامبر اعظم یا جاده‌های بین‌شهری هستید،
              تماس بگیرید تا پوشش مسیر و زمان تقریبی اعزام بررسی شود.
            </p>
            <a href={telHref(settings.phonePrimary)} className="btn-primary mt-5">
              <PhoneCall size={17} />
              تماس با امداد
            </a>
          </div>

          <div className="mt-8">
            <CoverageMap
              latitude={settings.latitude}
              longitude={settings.longitude}
              label="هشترود، میانه، مراغه و مسیرهای اطراف"
            />
          </div>
        </div>
      </section>
    </>
  );
}
