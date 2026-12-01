import Link from "next/link";
import { Clock3, Mail, MapPin, PhoneCall } from "lucide-react";
import { displayPhone, telHref, whatsappHref } from "@/lib/utils";
import type { Settings } from "@/lib/types";

const links = [
  { href: "/", label: "صفحه نخست" },
  { href: "/services", label: "خدمات ما" },
  { href: "/packages", label: "پکیج‌ها" },
  { href: "/blog", label: "وبلاگ" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" },
];

export default function Footer({ settings }: { settings: Settings }) {
  return (
    <footer className="bg-ink text-white/70">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber font-black text-ink">
              ا
            </span>
            <span>
              <span className="block text-base font-black text-white">{settings.businessName}</span>
              <span className="block text-xs text-white/60">{settings.tagline}</span>
            </span>
          </div>
          <p className="text-sm leading-7">{settings.description}</p>
          <p className="mt-4 text-xs text-white/60">مدیریت: {settings.manager}</p>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-black text-white">دسترسی سریع</h3>
          <ul className="space-y-3 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-amber">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/admin" className="transition-colors hover:text-amber">
                پنل ادمین
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-black text-white">شمارههای تماس امداد</h3>
          <ul className="space-y-3 text-sm">
            {settings.phones.map((phone) => (
              <li key={phone}>
                <a href={telHref(phone)} className="inline-flex items-center gap-2 hover:text-amber" dir="ltr">
                  <PhoneCall size={15} className="shrink-0 text-amber" />
                  {displayPhone(phone)}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={whatsappHref(settings.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex rounded-lg bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20"
          >
            چت واتساپ
          </a>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-black text-white">اطلاعات تماس</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin size={17} className="mt-1 shrink-0 text-amber" />
              <a href={settings.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-amber">
                {settings.address}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock3 size={17} className="mt-1 shrink-0 text-amber" />
              {settings.hours}
            </li>
            {settings.email && (
              <li className="flex gap-3">
                <Mail size={17} className="mt-1 shrink-0 text-amber" />
                <a href={`mailto:${settings.email}`} className="hover:text-amber" dir="ltr">
                  {settings.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {settings.businessName}. تمامی حقوق محفوظ است.</p>
          <p>طراحی و توسعه با Next.js — بهینه شده برای سئو و سرعت</p>
        </div>
      </div>
    </footer>
  );
}
