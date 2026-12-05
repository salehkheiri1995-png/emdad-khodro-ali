"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  FileText,
  HelpCircle,
  Images,
  LayoutDashboard,
  LogOut,
  MapPin,
  Package,
  Settings as SettingsIcon,
  Truck,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Settings } from "@/lib/types";

type IconEl = typeof LayoutDashboard;
type NavItem = { href: string; label: string; icon: IconEl };
type Section = { label: string; items: NavItem[] };

const SECTIONS: Section[] = [
  {
    label: "مدیریت",
    items: [
      { href: "/admin", label: "داشبورد", icon: LayoutDashboard },
      { href: "/admin/leads", label: "درخواست‌ها", icon: Users },
    ],
  },
  {
    label: "محتوا",
    items: [
      { href: "/admin/services", label: "خدمات", icon: Truck },
      { href: "/admin/areas", label: "مناطق", icon: MapPin },
      { href: "/admin/gallery", label: "گالری تصاویر", icon: Images },
      { href: "/admin/posts", label: "مقالات", icon: FileText },
      { href: "/admin/faqs", label: "سوالات متداول", icon: HelpCircle },
      { href: "/admin/packages", label: "پکیج‌ها", icon: Package },
    ],
  },
  {
    label: "سیستم",
    items: [{ href: "/admin/settings", label: "تنظیمات سایت", icon: SettingsIcon }],
  },
];

export default function AdminNav({
  settings,
  onClose,
}: {
  settings: Settings;
  onClose?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();

  function isActive(href: string) {
    return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    onClose?.();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-5 py-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-ink text-amber">
          {settings.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={settings.logo} alt="" className="h-full w-full object-contain p-1.5" />
          ) : (
            <span className="text-lg font-black">ا</span>
          )}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-black text-ink">{settings.businessName}</p>
          <p className="text-[11px] font-medium text-ink/45">پنل مدیریت</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 pb-4">
        {SECTIONS.map((section) => (
          <div key={section.label} className="mt-5 first:mt-1">
            <p className="mb-1.5 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-ink/40">
              {section.label}
            </p>
            <div className="space-y-1">
              {section.items.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
                      active
                        ? "bg-navy text-white shadow-sm"
                        : "text-ink/70 hover:bg-ink/5 hover:text-ink",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
                        active
                          ? "bg-amber text-ink"
                          : "bg-ink/5 text-ink/60 group-hover:text-ink",
                      )}
                    >
                      <item.icon size={17} />
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-1 border-t border-ink/5 p-3">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ink/5 text-ink/60">
            <BarChart3 size={17} />
          </span>
          مشاهده سایت
        </Link>
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-danger/80 transition-colors hover:bg-danger/10 hover:text-danger"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-danger/10 text-danger">
            <LogOut size={17} />
          </span>
          خروج از حساب
        </button>
      </div>
    </div>
  );
}
