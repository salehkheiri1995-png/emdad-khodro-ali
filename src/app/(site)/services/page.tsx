import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, PhoneCall } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import ServiceCard from "@/components/ServiceCard";
import { getServices, getSettings } from "@/lib/data";
import { breadcrumbSchema } from "@/lib/schema";
import { telHref } from "@/lib/utils";
import PersianPhone from "@/components/PersianPhone";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "خدمات امداد خودرو، خودروبر و مکانیک سیار",
  description:
    "خدمات امداد خودرو علی در هشت رود: خودروبر کفی، یدک‌کش شبانه‌روزی، مکانیک سیار، باتری به باتری، پنچرگیری و حمل خودرو بین‌شهری.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([getServices(), getSettings()]);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "خانه", path: "/" }, { name: "خدمات ما", path: "/services" }])} />
      <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-20">
        <div className="grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative">
          <nav className="mb-6 flex items-center gap-2 text-xs text-white/60" aria-label="مسیر صفحه">
            <Link href="/" className="hover:text-amber">خانه</Link>
            <span>/</span>
            <span className="text-white/80">خدمات ما</span>
          </nav>
          <span className="inline-flex rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-amber">
            امداد خودرو علی
          </span>
          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">خدمات ما</h1>
          <p className="mt-5 max-w-2xl leading-8 text-white/65">
            خودروبر، یدک‌کش و مکانیک سیار شبانه‌روزی در هشت رود. روی هر خدمت بزنید تا جزئیات، شرایط و مسیر تماس را ببینید.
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
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl bg-ink p-6 text-white sm:flex-row sm:p-8">
            <div>
              <h2 className="text-xl font-black">خدمت مورد نظر را پیدا نکردید؟</h2>
              <p className="mt-2 text-sm text-white/60">با امداد تماس بگیرید تا راهنمایی لازم انجام شود.</p>
            </div>
            <Link href="/contact" className="btn-primary shrink-0">
              درخواست تماس
              <ArrowLeft size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
