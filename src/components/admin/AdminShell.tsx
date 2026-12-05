"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import AdminNav from "./AdminNav";
import type { Settings } from "@/lib/types";

const TITLES: Array<[string, string]> = [
  ["/admin", "داشبورد"],
  ["/admin/leads", "درخواست‌ها"],
  ["/admin/services", "خدمات"],
  ["/admin/areas", "مناطق"],
  ["/admin/gallery", "گالری تصاویر"],
  ["/admin/posts", "مقالات"],
  ["/admin/faqs", "سوالات متداول"],
  ["/admin/packages", "پکیج‌ها"],
  ["/admin/settings", "تنظیمات سایت"],
];

export default function AdminShell({
  settings,
  children,
}: {
  settings: Settings;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const title =
    [...TITLES]
      .sort((a, b) => b[0].length - a[0].length)
      .find(([prefix]) => pathname === prefix || pathname.startsWith(prefix + "/"))?.[1] ??
    "پنل مدیریت";

  return (
    <div className="min-h-screen bg-[#f1f4f8] bg-gradient-to-b from-[#f7f9fc] to-[#eef2f7]">
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-amber focus:px-4 focus:py-2 focus:font-bold"
      >
        پرش به محتوای پنل
      </a>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 right-0 z-40 hidden w-72 border-l border-ink/10 bg-white lg:block">
        <AdminNav settings={settings} />
      </aside>

      {/* Mobile drawer backdrop */}
      {open && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-ink/50 lg:hidden"
          onClick={() => setOpen(false)}
          aria-label="بستن منو"
        />
      )}

      {/* Mobile drawer */}
      <aside
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-72 transform bg-white shadow-2xl transition-transform duration-300 lg:hidden",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex justify-end p-3">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-lg p-2 text-ink/60 hover:bg-ink/5"
            aria-label="بستن منو"
          >
            <X size={20} />
          </button>
        </div>
        <AdminNav settings={settings} onClose={() => setOpen(false)} />
      </aside>

      <div className="lg:mr-72">
        <header className="sticky top-0 z-30 border-b border-ink/5 bg-white/85 backdrop-blur-md">
          <div className="flex h-16 items-center justify-between gap-3 px-5 sm:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="rounded-lg border border-ink/10 p-2 text-ink lg:hidden"
                aria-label="باز کردن منو"
              >
                <Menu size={19} />
              </button>
              <div className="min-w-0">
                <p className="truncate text-base font-black text-ink">{title}</p>
                <p className="text-[11px] font-medium text-ink/50">{settings.businessName} — پنل مدیریت</p>
              </div>
            </div>
            <a
              href="/"
              target="_blank"
              className="hidden items-center gap-1.5 rounded-lg border border-ink/10 px-3 py-2 text-xs font-bold text-ink/70 transition-colors hover:border-amber hover:text-ink sm:inline-flex"
            >
              مشاهده سایت
              <ArrowUpRight size={14} />
            </a>
          </div>
        </header>
        <main id="admin-main" className="px-5 py-6 sm:px-8 sm:py-8">{children}</main>
      </div>
    </div>
  );
}
