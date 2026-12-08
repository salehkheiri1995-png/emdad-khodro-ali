import type { Metadata } from "next";
import Link from "next/link";
import { Clock3, Mail, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import LeadForm from "@/components/LeadForm";
import { getServices, getSettings } from "@/lib/data";
import { breadcrumbSchema } from "@/lib/schema";
import { displayPhone, telHref, whatsappHref } from "@/lib/utils";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "تماس با ما | شمارههای امداد شبانه‌روزی",
  description:
    "شماره تماس امداد خودرو هشترود، ثبت درخواست امداد و آدرس. پاسخگویی شبانه‌روزی برای خودروبر، یدک‌کش و مکانیک سیار.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const [settings, services] = await Promise.all([getSettings(), getServices()]);
  const mapEmbed =
    settings.latitude && settings.longitude
      ? `https://maps.google.com/maps?q=${settings.latitude},${settings.longitude}&z=15&output=embed`
      : "";

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "خانه", path: "/" }, { name: "تماس با ما", path: "/contact" }])} />
      <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-20">
        <div className="grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative">
          <nav className="mb-6 flex items-center gap-2 text-xs text-white/60" aria-label="مسیر صفحه">
            <Link href="/" className="hover:text-amber">خانه</Link>
            <span>/</span>
            <span className="text-white/80">تماس با ما</span>
          </nav>
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">تماس با امداد خودرو هشترود</h1>
          <p className="mt-5 max-w-2xl leading-8 text-white/65">
            برای دریافت امداد فوری تماس بگیرید یا مشخصات خود را ثبت کنید تا با شما تماس بگیریم. پاسخگویی شبانه‌روزی است.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            <div className="card p-6">
              <h2 className="flex items-center gap-2 text-lg font-black text-ink">
                <PhoneCall size={20} className="text-amber-700" />
                شماره تماس امداد
              </h2>
              <div className="mt-4 space-y-2">
                {settings.phones.map((phone, index) => (
                  <a
                    key={phone}
                    href={telHref(phone)}
                    className="flex items-center justify-between rounded-xl bg-mist px-4 py-3 hover:bg-amber/15"
                    dir="ltr"
                  >
                    <span className="text-sm font-bold text-ink">{displayPhone(phone)}</span>
                    <span className="text-[10px] font-bold text-ink/65">
                      {index === 0 ? "اصلی" : `خط ${index + 1}`}
                    </span>
                  </a>
                ))}
              </div>
              <a
                href={whatsappHref(settings.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-4 w-full"
              >
                <MessageCircle size={18} />
                ارسال پیام در واتساپ
              </a>
            </div>

            <div className="card p-6">
              <h2 className="text-lg font-black text-ink">اطلاعات تماس</h2>
              <ul className="mt-4 space-y-4 text-sm">
                <li className="flex gap-3">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-amber-700" />
                  <a href={settings.mapUrl} target="_blank" rel="noopener noreferrer" className="leading-6 text-ink/65 hover:text-ink">
                    {settings.address}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock3 size={18} className="mt-0.5 shrink-0 text-amber-700" />
                  <span className="leading-6 text-ink/65">{settings.hours}</span>
                </li>
                {settings.email && (
                  <li className="flex gap-3">
                    <Mail size={18} className="mt-0.5 shrink-0 text-amber-700" />
                    <a href={`mailto:${settings.email}`} dir="ltr" className="leading-6 text-ink/65 hover:text-ink">
                      {settings.email}
                    </a>
                  </li>
                )}
              </ul>
              <a href={settings.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-outline mt-5 w-full">
                <MapPin size={17} />
                مشاهده موقعیت روی نقشه
              </a>
            </div>
          </div>

          <div>
            <LeadForm services={services} />
            <p className="mt-4 text-center text-xs leading-6 text-ink/65">
              اطلاعات شما فقط برای هماهنگی امداد استفاده میشود و در اختیار شخص ثالث قرار نمیگیرد.
            </p>
          </div>
        </div>

        {mapEmbed && (
          <div className="mt-10 overflow-hidden rounded-2xl border border-ink/10 shadow-card">
            <iframe
              src={mapEmbed}
              title="موقعیت امداد خودرو هشترود روی نقشه"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-[360px] w-full border-0"
            />
          </div>
        )}
      </section>
    </>
  );
}
