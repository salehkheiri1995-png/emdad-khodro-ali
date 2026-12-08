"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, PhoneCall, X } from "lucide-react";
import { cn, telHref } from "@/lib/utils";
import { safeImageSrc } from "@/lib/images";
import { UTILITY_NAV_KEYS, visibleNavItems } from "@/lib/nav";
import PersianPhone from "./PersianPhone";
import type { Settings } from "@/lib/types";

export default function Header({ settings }: { settings: Settings }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const navItems = visibleNavItems(settings.hiddenNav);
  const mainLinks = navItems.filter((item) => !UTILITY_NAV_KEYS.includes(item.key));
  const utilityLinks = navItems.filter((item) => UTILITY_NAV_KEYS.includes(item.key));

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function isActive(href: string) {
    return href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden border-b border-ink/5 bg-white text-ink/60 md:block">
        <div className="container-x flex h-9 items-center justify-between text-xs font-semibold">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-amber" />
            {settings.hours} — پاسخگویی در تمام روزهای سال
          </span>
          <div className="flex items-center gap-5">
            {utilityLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hidden transition-colors hover:text-amber-700 lg:inline"
              >
                {link.label}
              </Link>
            ))}
            <a href={telHref(settings.phonePrimary)} className="font-bold text-ink transition-colors hover:text-amber-700">
              تماس فوری: <PersianPhone value={settings.phonePrimary} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-ink/5 bg-white/95 backdrop-blur-lg">
        <div className="container-x flex h-[78px] items-center justify-between gap-3 sm:h-[84px] sm:gap-4">
          <Link href="/" className="flex shrink-0 items-center gap-2.5 sm:gap-3" onClick={() => setOpen(false)}>
            <span className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-ink text-amber shadow-md ring-1 ring-amber/30 sm:h-16 sm:w-16">
              {settings.logo ? (
                <Image
                  src={safeImageSrc(settings.logo, "/images/logo-round.webp")}
                  alt={settings.businessName}
                  width={64}
                  height={64}
                  className="h-full w-full object-contain p-1.5"
                  priority
                />
              ) : (
                <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden="true">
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
              <span className="block text-[15px] font-black text-ink sm:text-lg lg:text-xl">
                {settings.businessName}
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold text-ink/60 sm:text-[11px]">
                {settings.tagline}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="منوی اصلی">
            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "rounded-lg px-2 py-2 text-[12px] font-bold transition-colors",
                  isActive(link.href)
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
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/10 text-ink lg:hidden"
            >
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-menu"
            className="border-t border-ink/5 bg-white px-5 pb-5 pt-2 lg:hidden"
            aria-label="منوی موبایل"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "rounded-lg px-3 py-3 text-sm font-bold",
                    isActive(link.href) ? "bg-navy/5 text-navy" : "text-ink/70",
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
