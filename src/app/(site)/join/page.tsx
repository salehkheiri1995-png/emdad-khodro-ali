import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, HandCoins, MapPin, ShieldCheck, Truck } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import JoinForm from "@/components/JoinForm";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "همکاری امدادگر و خودروبر | امداد خودرو هشترود",
  description:
    "اگر خودروبر، یدک‌کش، مکانیک سیار یا امدادگر باتری و پنچرگیری هستید، برای همکاری با امداد خودرو هشترود ثبت‌نام کنید.",
  alternates: { canonical: "/join" },
};

const benefits = [
  { icon: HandCoins, title: "درآمد منصفانه", text: "هماهنگی شفاف هزینه و تسویه منظم" },
  { icon: MapPin, title: "محدودهٔ مشخص", text: "اعزام در هشترود و مسیرهای اطراف" },
  { icon: ShieldCheck, title: "پشتیبانی", text: "هماهنگی و پشتیبانی درخواست‌ها" },
  { icon: Truck, title: "تجهیزات متنوع", text: "خودروبر، یدک‌کش و خدمات سیار" },
];

export default function JoinPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "خانه", path: "/" },
          { name: "همکاری امدادگر", path: "/join" },
        ])}
      />
      <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-20">
        <div className="grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative">
          <nav className="mb-6 flex items-center gap-2 text-xs text-white/60" aria-label="مسیر صفحه">
            <Link href="/" className="hover:text-amber">خانه</Link>
            <span>/</span>
            <span className="text-white/80">همکاری امدادگر</span>
          </nav>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-amber">
            <BadgeCheck size={14} />
            همکاری با تیم امداد
          </span>
          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
            امدادگر یا خودروبر هستید؟
          </h1>
          <p className="mt-5 max-w-2xl leading-8 text-white/65">
            برای همکاری در خدمات خودروبر، یدک‌کش، مکانیک سیار، باتری به باتری و پنچرگیری
            در هشترود و مسیرهای اطراف، فرم زیر را تکمیل کنید.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <JoinForm />

          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {benefits.map((item) => (
                <div key={item.title} className="card p-5">
                  <item.icon size={22} className="text-amber-700" />
                  <h2 className="mt-3 text-sm font-black text-ink">{item.title}</h2>
                  <p className="mt-1 text-xs leading-6 text-ink/65">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="card p-6">
              <h2 className="text-lg font-black text-ink">شرایط همکاری</h2>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-ink/65">
                <li>داشتن خودرو/تجهیزات فعال و آمادهٔ اعزام</li>
                <li>پاسخگویی تلفنی و حضور در محدودهٔ اعلام‌شده</li>
                <li>رعایت ایمنی و رفتار حرفه‌ای با مشتری</li>
                <li>هماهنگی هزینه و تسویه طبق توافق</li>
              </ul>
              <p className="mt-4 rounded-xl bg-mist p-3 text-[11px] leading-6 text-ink/60">
                ثبت فرم به معنی قطعی همکاری نیست؛ درخواست شما بررسی و در صورت نیاز تماس گرفته می‌شود.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
