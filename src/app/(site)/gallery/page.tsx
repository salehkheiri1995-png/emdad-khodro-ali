import type { Metadata } from "next";
import Link from "next/link";
import { Camera, PhoneCall } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import PersianPhone from "@/components/PersianPhone";
import PhotoGallery from "@/components/PhotoGallery";
import { getGallery, getSettings } from "@/lib/data";
import { breadcrumbSchema } from "@/lib/schema";
import { telHref } from "@/lib/utils";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "تصاویر واقعی امداد خودرو، خودروبر و یدک‌کش هشترود",
  description:
    "گالری تصاویر واقعی امداد خودرو هشترود: خودروبر کفی، یدک‌کش، مکانیک سیار و عملیات امداد در جاده‌ها و مسیرهای اطراف.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const [settings, photos] = await Promise.all([getSettings(), getGallery()]);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "خانه", path: "/" },
          { name: "گالری تصاویر", path: "/gallery" },
        ])}
      />

      <section className="relative overflow-hidden bg-ink py-14 text-white sm:py-20">
        <div className="grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative">
          <nav className="mb-6 flex items-center gap-2 text-xs text-white/60" aria-label="مسیر صفحه">
            <Link href="/" className="hover:text-amber">خانه</Link>
            <span>/</span>
            <span className="text-white/80">گالری تصاویر</span>
          </nav>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-amber">
            <Camera size={14} />
            تصاویر واقعی از عملیات امداد
          </span>
          <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-5xl">
            گالری امداد خودرو هشترود
          </h1>
          <p className="mt-5 max-w-2xl leading-8 text-white/65">
            بخشی از تصاویر واقعی خودروبر، یدک‌کش، مکانیک سیار و عملیات امداد جاده‌ای مجموعه؛
            در هشترود، آزادراه پیامبر اعظم و مسیرهای اطراف.
          </p>
          <a href={telHref(settings.phonePrimary)} className="btn-primary mt-8">
            <PhoneCall size={18} />
            تماس فوری <PersianPhone value={settings.phonePrimary} />
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <PhotoGallery photos={photos} />
          <div className="mt-10 rounded-2xl border-2 border-amber/30 bg-cream p-6 text-center sm:p-8">
            <h2 className="text-xl font-black text-ink">خودرو شما هم نیاز به امداد دارد؟</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-ink/70">
              شبانه‌روزی در هشترود، میانه، مراغه، چارایماق، قره چمن و مسیرهای اطراف آماده اعزام هستیم.
            </p>
            <a href={telHref(settings.phonePrimary)} className="btn-primary mt-5">
              <PhoneCall size={17} />
              درخواست امداد فوری
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
