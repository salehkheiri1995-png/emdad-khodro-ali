"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, PhoneCall, X } from "lucide-react";
import { cn, telHref } from "@/lib/utils";
import PersianPhone from "./PersianPhone";
import type { Settings } from "@/lib/types";

const links = [
  { href: "/", label: "صفحه نخست" },
  { href: "/services", label: "خدمات ما" },
  { href: "/packages", label: "پکیج‌ها" },
  { href: "/blog", label: "وبلاگ" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" },
];

export default function Header({ settings }: { settings: Settings }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-ink text-white/75 md:block">
        <div className="container-x flex h-9 items-center justify-between text-xs font-semibold">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            {settings.hours} — پاسخگویی در تمام روزهای سال
          </span>
          <a href={telHref(settings.phonePrimary)} className="transition-colors hover:text-amber">
            تماس فوری: <PersianPhone value={settings.phonePrimary} />
          </a>
        </div>
      </div>

      <div className="border-b border-ink/5 bg-white/95 backdrop-blur-lg">
        <div className="container-x flex h-[72px] items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-ink text-amber shadow-md">
              {settings.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={settings.logo} alt={settings.businessName} className="h-full w-full object-contain p-1" />
              ) : (
                <svg viewBox="0 0 40 40" className="h-7 w-7" aria-hidden="true">
                  <path
                    d="M8 27h24M11 27l2-8h14l2 8M13 19l3-5h8l3 5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="14" cy="30" r="2.6" fill="currentColor" />
                  <circle cx="26" cy="30" r="2.6" fill="currentColor" />
                </svg>
              )}
            </span>
            <span className="leading-tight">
              <span className="block text-base font-black text-ink">{settings.businessName}</span>
              <span className="block text-[11px] font-medium text-ink/65">{settings.tagline}</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="منوی اصلی">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-bold transition-colors",
                  pathname === link.href
                    ? "bg-navy/5 text-navy"
                    : "text-ink/65 hover:bg-ink/5 hover:text-ink",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={telHref(settings.phonePrimary)}
              className="hidden btn-primary sm:inline-flex"
            >
              <PhoneCall size={17} />
              درخواست امداد فوری
            </a>
            <button
              type="button"
              aria-label={open ? "بستن منو" : "باز کردن منو"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/10 text-ink lg:hidden"
            >
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-ink/5 bg-white px-5 pb-5 pt-2 lg:hidden" aria-label="منوی موبایل">
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-3 text-sm font-bold",
                    pathname === link.href ? "bg-navy/5 text-navy" : "text-ink/70",
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <a href={telHref(settings.phonePrimary)} className="btn-primary mt-3">
                <PhoneCall size={17} />
                تماس فوری <PersianPhone value={settings.phonePrimary} />
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
