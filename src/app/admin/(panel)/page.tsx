import Link from "next/link";
import { ArrowLeft, FileText, HelpCircle, Images, MapPin, Package, Phone, Truck, Users } from "lucide-react";
import { getDb } from "@/lib/data";
import { displayPhone, formatDate, telHref } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const db = await getDb();
  const newLeads = db.leads.filter((lead) => lead.status === "new").length;

  const stats = [
    { label: "درخواست جدید", value: newLeads, icon: Users, color: "bg-amber/15 text-amber-700" },
    { label: "کل درخواستها", value: db.leads.length, icon: Phone, color: "bg-navy/10 text-navy" },
    { label: "خدمات", value: db.services.length, icon: Truck, color: "bg-teal/10 text-teal" },
    { label: "مناطق", value: db.areas.length, icon: MapPin, color: "bg-navy/10 text-navy" },
    { label: "تصاویر گالری", value: db.gallery.length, icon: Images, color: "bg-amber/15 text-amber-700" },
    { label: "مقالات", value: db.posts.length, icon: FileText, color: "bg-navy/10 text-navy" },
    { label: "سوالات متداول", value: db.faqs.length, icon: HelpCircle, color: "bg-amber/15 text-amber-700" },
    { label: "پکیجها", value: db.packages.length, icon: Package, color: "bg-teal/10 text-teal" },
  ];

  return (
    <div>
      <div className="mb-7">
        <h1 className="text-2xl font-black text-ink">داشبورد مدیریت</h1>
        <p className="mt-1 text-sm text-ink/65">خلاصهای از وضعیت سایت و درخواستهای اخیر.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="card flex items-center gap-4 p-5">
            <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}>
              <stat.icon size={22} />
            </span>
            <div>
              <p className="text-2xl font-black text-ink">{stat.value.toLocaleString("fa-IR")}</p>
              <p className="text-xs font-semibold text-ink/65">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-ink/5 px-5 py-4">
            <h2 className="text-base font-black text-ink">آخرین درخواستها</h2>
            <Link href="/admin/leads" className="inline-flex items-center gap-1 text-xs font-bold text-navy">
              مشاهده همه
              <ArrowLeft size={14} />
            </Link>
          </div>
          {db.leads.length === 0 ? (
            <p className="p-8 text-center text-sm text-ink/65">هنوز درخواستی ثبت نشده است.</p>
          ) : (
            <div className="divide-y divide-ink/5">
              {db.leads.slice(0, 5).map((lead) => (
                <div key={lead.id} className="flex items-center justify-between gap-4 px-5 py-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-ink">{lead.name}</p>
                    <p className="mt-0.5 truncate text-xs text-ink/65">{lead.service || "بدون خدمت"} — {formatDate(lead.createdAt)}</p>
                  </div>
                  <a href={telHref(lead.phone)} className="shrink-0 text-xs font-bold text-navy" dir="ltr">
                    {displayPhone(lead.phone)}
                  </a>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="card p-5">
          <h2 className="text-base font-black text-ink">دسترسی سریع</h2>
          <div className="mt-4 grid gap-2">
            {[
              { href: "/admin/services", label: "افزودن یا ویرایش خدمات" },
              { href: "/admin/areas", label: "مدیریت مناطق تحت پوشش" },
              { href: "/admin/gallery", label: "افزودن تصویر به گالری" },
              { href: "/admin/posts", label: "نوشتن مقاله جدید" },
              { href: "/admin/settings", label: "ویرایش شمارهها، لوگو و سئو" },
              { href: "/admin/packages", label: "مدیریت پکیجها" },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="flex items-center justify-between rounded-xl bg-mist px-4 py-3 text-sm font-bold text-ink/70 hover:bg-amber/15 hover:text-ink">
                {item.label}
                <ArrowLeft size={15} />
              </Link>
            ))}
          </div>
          <div className="mt-5 rounded-xl bg-ink p-4 text-white">
            <p className="text-xs leading-6 text-white/60">
              برای فعالسازی پرداخت آنلاین، مقدار ZARINPAL_MERCHANT_ID را در فایل محیطی سرور تنظیم کنید.
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- backup download endpoint */}
          <a
            href="/api/admin/backup"
            className="mt-3 flex items-center justify-between rounded-xl bg-mist px-4 py-3 text-sm font-bold text-ink/70 hover:bg-amber/15 hover:text-ink"
          >
            دانلود نسخه پشتیبان دیتابیس
            <ArrowLeft size={15} />
          </a>
        </section>
      </div>
    </div>
  );
}
