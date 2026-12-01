import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, Clock3, PhoneCall, ShieldCheck, Truck, UserRound } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { getAreas, getSettings } from "@/lib/data";
import { breadcrumbSchema } from "@/lib/schema";
import { displayPhone, telHref } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "درباره ما | خودروبر و مکانیک سیار هشت رود",
  description:
    "آشنایی با امداد خودرو علی، مدیریت افشین محمدزاده؛ ارائه خدمات خودروبر، یدک‌کش و مکانیک سیار شبانه‌روزی در هشت رود و مسیرهای اطراف.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [settings, areas] = await Promise.all([getSettings(), getAreas()]);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "خانه", path: "/" }, { name: "درباره ما", path: "/about" }])} />
      <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-24">
        <div className="grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative max-w-4xl">
          <nav className="mb-6 flex items-center gap-2 text-xs text-white/60" aria-label="مسیر صفحه">
            <Link href="/" className="hover:text-amber">خانه</Link>
            <span>/</span>
            <span className="text-white/80">درباره ما</span>
          </nav>
          <h1 className="text-4xl font-black leading-[1.3] tracking-tight sm:text-5xl">
            امداد خودرو علی؛ همراه شبانه‌روزی شما در هشت رود
          </h1>
          <p className="mt-6 max-w-2xl leading-8 text-white/65">
            امداد خودرو علی با مدیریت {settings.manager} برای ارائه خدمات خودروبر، یدک‌کش و مکانیک سیار در هشت رود و مسیرهای اطراف فعالیت میکند. هدف ما رسیدن سریع، تصمیم درست در محل و جابهجایی ایمن خودرو است.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div>
            <h2 className="text-2xl font-black text-ink">داستان ما</h2>
            <div className="mt-5 space-y-5 text-base leading-8 text-ink/70">
              <p>
                خرابی خودرو همیشه در زمان و مکان مناسبی اتفاق نمیافتد. در جاده کوهستانی، نیمهشب یا زمانی که خانواده در خودرو منتظر است، داشتن یک شماره مطمئن میتواند تفاوت بزرگی ایجاد کند.
              </p>
              <p>
                امداد خودرو علی با تمرکز بر منطقه هشت رود و مسیرهای اطراف، خدمات خودروبر کفی، یدک‌کشی، مکانیک سیار، باتری به باتری، پنچرگیری و حمل بین‌شهری خودرو را ارائه میدهد. در هر درخواست، ابتدا شرایط خودرو و موقعیت مکانی بررسی میشود و سپس مناسبترین روش امداد انتخاب میگردد.
              </p>
              <p>
                تعهد ما ساده است: پاسخگویی شبانه‌روزی، اعلام شفاف شرایط خدمت و رعایت اصول ایمنی در حمل و جابهجایی خودرو.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Clock3, title: "۲۴/۷", text: "پاسخگویی و اعزام" },
                { icon: Truck, title: "ناوگان امداد", text: "خودروبر و یدک‌کش" },
                { icon: BadgeCheck, title: "شفافیت", text: "اعلام هزینه پیش از اعزام" },
              ].map((item) => (
                <div key={item.title} className="card p-5">
                  <item.icon size={24} className="mb-3 text-amber" />
                  <h3 className="text-base font-black text-ink">{item.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-ink/65">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="relative h-48 bg-gradient-to-br from-navy to-ink">
              <div className="grid-pattern absolute inset-0 opacity-50" aria-hidden="true" />
              <Truck size={90} strokeWidth={1} className="absolute bottom-5 left-6 text-amber/70" />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber/20 text-navy">
                  <UserRound size={24} />
                </span>
                <div>
                  <p className="text-xs text-ink/65">مدیریت مجموعه</p>
                  <p className="text-base font-black text-ink">{settings.manager}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-7 text-ink/70">
                پاسخگویی مستقیم، هماهنگی اعزام و پیگیری خدمات امداد خودرو در هشت رود.
              </p>
              <a href={telHref(settings.phonePrimary)} className="btn-primary mt-5 w-full">
                <PhoneCall size={17} />
                تماس با مدیریت
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <h2 className="text-2xl font-black text-ink">مناطق تحت پوشش</h2>
          <p className="mt-3 max-w-2xl text-ink/70">اعزام شبانه‌روزی در هشت رود، آزادراه پیامبر اعظم و مسیرهای اطراف.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {areas.map((area) => (
              <Link key={area.id} href={`/areas/${area.slug}`} className="rounded-xl border border-ink/10 bg-mist px-4 py-3 text-sm font-bold text-ink hover:border-amber">
                {area.name}
              </Link>
            ))}
          </div>
          <div className="mt-10 rounded-2xl bg-mist p-6 sm:p-8">
            <ShieldCheck size={28} className="mb-3 text-navy" />
            <h2 className="text-xl font-black text-ink">تعهد ما به رانندگان</h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-ink/65">
              پاسخگویی شبانه‌روزی، اعلام شفاف شرایط خدمت و رعایت اصول ایمنی، سه اصل همیشگی امداد خودرو علی است.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
