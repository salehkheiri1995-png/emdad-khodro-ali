import Image from "next/image";
import Link from "next/link";
import { Clock3, Instagram, Mail, MapPin, MessageCircle, PhoneCall, Send } from "lucide-react";
import InstallApp from "./InstallApp";
import { displayPhone, telHref, whatsappHref } from "@/lib/utils";
import { safeImageSrc } from "@/lib/images";
import { visibleNavItems } from "@/lib/nav";
import type { Settings } from "@/lib/types";

export default function Footer({ settings }: { settings: Settings }) {
  const navItems = visibleNavItems(settings.hiddenNav);
  const address = [settings.streetAddress, settings.city, settings.region]
    .filter(Boolean)
    .join("، ");

  return (
    <footer className="bg-ink text-white/70">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-amber font-black text-ink">
              {settings.logo ? (
                <Image
                  src={safeImageSrc(settings.logo, "/images/logo-round.webp")}
                  alt={settings.businessName}
                  width={44}
                  height={44}
                  className="h-full w-full object-contain p-1"
                />
              ) : (
                "ا"
              )}
            </span>
            <span>
              <span className="block text-base font-black text-white">{settings.businessName}</span>
              <span className="block text-xs text-white/60">{settings.tagline}</span>
            </span>
          </div>
          <p className="text-sm leading-7">{settings.description}</p>
          <p className="mt-4 text-xs text-white/60">مدیریت: {settings.manager}</p>
          <InstallApp />
          <div className="mt-5 flex items-center gap-2">
            {settings.instagram ? (
              <a
                href={settings.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="اینستاگرام"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
              >
                <Instagram size={17} />
              </a>
            ) : null}
            {settings.telegram ? (
              <a
                href={settings.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تلگرام"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
              >
                <Send size={17} />
              </a>
            ) : null}
            {settings.reviewUrl ? (
              <a
                href={settings.reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/20"
              >
                ثبت نظر
              </a>
            ) : null}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-black text-white">دسترسی سریع</h3>
          <ul className="space-y-3 text-sm">
            {navItems.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-amber">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/gallery" className="transition-colors hover:text-amber">
                گالری تصاویر
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="transition-colors hover:text-amber">
                حریم خصوصی
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-amber">
                قوانین و شرایط
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-black text-white">شماره تماس امداد</h3>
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
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20"
          >
            <MessageCircle size={15} />
            چت واتساپ
          </a>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-black text-white">اطلاعات تماس</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin size={17} className="mt-1 shrink-0 text-amber" />
              <a href={settings.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-amber">
                {address || settings.address}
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
        <div className="container-x flex flex-col gap-2 py-5 pb-24 text-xs sm:flex-row sm:items-center sm:justify-between lg:pb-5">
          <p>© {new Date().getFullYear()} {settings.businessName}. تمامی حقوق محفوظ است.</p>
          <p>سایت رسمی {settings.businessName} — هشترود و مسیرهای اطراف</p>
        </div>
      </div>
    </footer>
  );
}
