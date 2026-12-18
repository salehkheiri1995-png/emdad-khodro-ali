import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Handshake,
  MapPin,
  MessageCircle,
  PhoneCall,
  Search,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import LeadForm from "@/components/LeadForm";
import PhotoGallery from "@/components/PhotoGallery";
import CoverageMap from "@/components/CoverageMap";
import ServiceCard from "@/components/ServiceCard";
import { getAreas, getFaqs, getGallery, getPosts, getServices, getSettings } from "@/lib/data";
import { readingTime } from "@/lib/article";
import { faqSchema } from "@/lib/schema";
import { displayPhone, formatDate, telHref, toPersianDigits, whatsappHref } from "@/lib/utils";
import { safeImageSrc } from "@/lib/images";
import { isNavVisible } from "@/lib/nav";
import PersianPhone from "@/components/PersianPhone";

export const revalidate = 300;

export default async function HomePage() {
  const [settings, services, areas, faqs, posts, gallery] = await Promise.all([
    getSettings(),
    getServices(),
    getAreas(),
    getFaqs(),
    getPosts(),
    getGallery(),
  ]);

  return (
    <>
      {/* ── هیرو با عکس تمام‌عرض ───────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-white text-ink">
        <Image
          src={safeImageSrc(settings.heroImage, "/images/hero.webp")}
          alt={`${settings.businessName} — ${settings.tagline}`}
          fill
          priority
          fetchPriority="high"
          loading="eager"
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* بدون پرده تیره؛ فقط یک محو سفید ملایم در لبه‌ها تا عکس واضح بماند */}
        <div
          className="absolute inset-y-0 right-0 hidden w-2/3 bg-gradient-to-l from-white/70 via-white/30 to-transparent md:block"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent"
          aria-hidden="true"
        />

        <div className="container-x relative py-14 sm:py-20 lg:py-24">
          <div className="max-w-2xl rounded-3xl border border-white/70 bg-white/90 p-6 shadow-[0_30px_80px_-40px_rgba(11,27,43,0.45)] backdrop-blur-sm sm:bg-white/80 sm:p-8 sm:backdrop-blur-md">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber/40 bg-white/90 px-4 py-2 text-xs font-bold text-ink shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
              </span>
              {settings.businessName} — شبانه‌روزی در کنار شما
            </span>

            <h1 className="mt-6 font-display text-[2.1rem] font-black leading-[1.45] tracking-tight text-ink sm:text-5xl sm:leading-[1.35] lg:text-[3.35rem]">
              امداد خودرو شبانه‌روزی هشترود
              <span className="relative mt-2 block w-fit text-amber-800">
                امداد افشین؛ همیشه کنار شما!
                <span
                  className="absolute inset-x-0 -bottom-1 h-2 -skew-x-6 rounded-full bg-amber/40 sm:h-2.5"
                  aria-hidden="true"
                />
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-ink/70 sm:text-lg">
              {settings.heroText}
            </p>

            <p className="mt-3 max-w-xl text-sm font-semibold leading-7 text-ink/60">
              پوشش خدمات: هشترود، آزادراه پیامبر اعظم، میانه، مراغه، نظرکهریزی، چارایماق، بستان‌آباد و قره چمن.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href={telHref(settings.phonePrimary)} className="btn-primary text-base">
                <PhoneCall size={19} />
                تماس فوری با <PersianPhone value={settings.phonePrimary} />
              </a>
              <a href="#services" className="btn-outline text-base shadow-sm">
                <Wrench size={18} />
                مشاهده خدمات
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-ink/70">
              {["اعزام سریع به محل", "حمل ایمن و اصولی", "پوشش شهری و بین‌شهری"].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-amber-700" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── کارت شماره تماس ─────────────────────────────────────── */}
      <section className="bg-white pb-2 pt-10 sm:pt-14">
        <div className="container-x">
          <div className="gold-frame mx-auto max-w-3xl px-6 py-9 text-center sm:px-10 sm:py-10">
            <h2 className="text-2xl font-black text-amber-800 sm:text-3xl">
              شماره امداد خودرو {settings.city}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-ink/65 sm:text-base">
              برای دریافت خدمات فوری امداد خودرو در {settings.city}، میانه، مراغه، چارایماق، قره چمن و مسیرهای اطراف، همین حالا تماس بگیرید.
            </p>
            <a
              href={telHref(settings.phonePrimary)}
              className="mt-6 inline-flex w-full max-w-md flex-col items-center gap-1 rounded-2xl bg-gradient-to-b from-[#fbbf24] to-amber px-6 py-4 text-ink shadow-xl shadow-amber/30 ring-1 ring-inset ring-white/40 transition-transform hover:-translate-y-0.5"
            >
              <span className="flex items-center gap-3 text-2xl font-black sm:text-3xl" dir="ltr">
                <PhoneCall size={28} />
                {displayPhone(settings.phonePrimary)}
              </span>
              <span className="text-xs font-bold text-ink/70">تماس فوری (۲۴ ساعته)</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── نوار آمار ───────────────────────────────────────────── */}
      <section className="border-b border-ink/5 bg-white">
        <div className="container-x grid gap-4 py-7 sm:grid-cols-3">
          {[
            { value: "۲۴/۷", label: "پاسخگویی شبانه‌روزی" },
            { value: toPersianDigits(String(services.length)), label: "خدمت تخصصی امداد" },
            { value: toPersianDigits(String(areas.length)), label: "منطقه و مسیر تحت پوشش" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center justify-center gap-4 px-2 sm:justify-start">
              <span className="text-3xl font-black text-amber-800">{stat.value}</span>
              <span className="text-sm font-semibold leading-6 text-ink/65">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── دسترسی سریع ─────────────────────────────────────────── */}
      <section className="bg-white py-8">
        <div className="container-x">
          <p className="mb-4 text-xs font-black text-ink/75">دسترسی سریع</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                key: "contact" as const,
                href: "/contact",
                icon: ClipboardCheck,
                title: "ثبت درخواست امداد",
                text: "فرم آنلاین یا تماس فوری",
              },
              {
                key: "track" as const,
                href: "/track",
                icon: Search,
                title: "پیگیری درخواست",
                text: "با کد رهگیری و شماره موبایل",
              },
              {
                key: "join" as const,
                href: "/join",
                icon: Handshake,
                title: "همکاری امدادگر",
                text: "ثبت‌نام خودروبر و مکانیک سیار",
              },
            ]
              .filter((item) => isNavVisible(settings.hiddenNav, item.key))
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-4 rounded-2xl border border-amber/25 bg-white p-5 transition-colors hover:border-amber hover:bg-cream"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber/15 text-amber-700 transition-colors group-hover:bg-amber group-hover:text-ink">
                    <item.icon size={20} />
                  </span>
                  <span>
                    <span className="block text-sm font-black text-ink">{item.title}</span>
                    <span className="mt-0.5 block text-xs text-ink/60">{item.text}</span>
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* ── خدمات ───────────────────────────────────────────────── */}
      <section id="services" className="section bg-white">
        <div className="container-x">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="eyebrow justify-center">
              <span className="h-px w-7 bg-amber" />
              خدمات ما
            </span>
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
              خدمات امداد خودرو در محل
            </h2>
            <span className="mx-auto mt-4 block h-1 w-24 rounded-full bg-amber" aria-hidden="true" />
            <p className="mt-4 text-ink/65">
              خودروبر کفی، یدک‌کش، مکانیک سیار، باتری به باتری، پنچرگیری و حمل بین‌شهری — روی هر خدمت بزنید تا جزئیات را ببینید.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* ── درباره ما ───────────────────────────────────────────── */}
      <section className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow">
              <span className="h-px w-7 bg-amber" />
              درباره {settings.businessName}
            </span>
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
              همراه مطمئن رانندگان در هشترود و جاده‌های اطراف
            </h2>
            <p className="mt-5 text-base leading-8 text-ink/65">
              {settings.businessName} با مدیریت {settings.manager}، برای ارائه خدمات خودروبر، یدک‌کش و مکانیک سیار در هشترود و مسیرهای اطراف فعالیت می‌کند. هدف ما رسیدن سریع، تصمیم‌گیری درست در محل و جابه‌جایی ایمن خودرو است.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Clock3, title: "شبانه‌روزی", text: "پاسخگویی در تمام ساعات" },
                { icon: BadgeCheck, title: "شفافیت", text: "اعلام شرایط پیش از اعزام" },
                { icon: ShieldCheck, title: "ایمنی", text: "رعایت اصول امداد جاده‌ای" },
              ].map((item) => (
                <div key={item.title} className="rounded-xl border border-amber/25 bg-white p-4">
                  <item.icon size={22} className="mb-3 text-amber-700" />
                  <h3 className="text-sm font-black text-ink">{item.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-ink/65">{item.text}</p>
                </div>
              ))}
            </div>
            <Link href="/about" className="btn-outline mt-8">
              درباره ما بیشتر بدانید
              <ArrowLeft size={17} />
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-3xl border-2 border-amber/40 bg-cream p-8 text-ink sm:p-10">
            <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-amber/15 blur-2xl" aria-hidden="true" />
            <div className="relative">
              <Truck size={54} strokeWidth={1.2} className="mb-8 text-amber-700" />
              <h3 className="text-2xl font-black">برای هر شرایطی، یک راه‌حل مطمئن</h3>
              <p className="mt-3 text-sm leading-7 text-ink/65">
                خودرو روشن نمی‌شود؟ در جاده متوقف شده‌اید؟ نیاز به حمل ایمن خودرو دارید؟ تیم {settings.businessName} با تجهیزات مناسب به محل شما اعزام می‌شود.
              </p>
              <div className="mt-8 space-y-3">
                {[
                  "اعزام مکانیک سیار در صورت امکان تعمیر در محل",
                  "اعزام خودروبر کفی برای حمل ایمن خودرو",
                  "هماهنگی شفاف هزینه پیش از حرکت",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm font-medium text-ink/80">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-amber-700" />
                    {item}
                  </div>
                ))}
              </div>
              <a href={telHref(settings.phonePrimary)} className="btn-primary mt-8 w-full sm:w-auto">
                <PhoneCall size={18} />
                تماس با امدادگر
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── مناطق تحت پوشش ──────────────────────────────────────── */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="text-center">
            <span className="eyebrow justify-center">
              <span className="h-px w-7 bg-amber" />
              مناطق تحت پوشش
            </span>
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">همیشه نزدیک شما</h2>
            <p className="mx-auto mt-4 max-w-2xl text-ink/70">
              اعزام شبانه‌روزی در{" "}
              {[
                ["hashtrod", "هشترود"],
                ["mianeh", "میانه"],
                ["maragheh", "مراغه"],
                ["bostanabad", "بستان‌آباد"],
                ["charaimaq", "چارایماق"],
                ["ghareh-chaman", "قره چمن"],
                ["payambar-azam-highway", "آزادراه پیامبر اعظم"],
              ].map(([slug, name], index) => (
                <span key={slug}>
                  {index > 0 ? "، " : ""}
                  <Link
                    href={`/areas/${slug}`}
                    className="font-bold text-navy underline underline-offset-4 hover:text-ink"
                  >
                    {name}
                  </Link>
                </span>
              ))}{" "}
              و مسیرهای اطراف.
            </p>
          </div>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            {areas.map((area) => (
              <Link
                key={area.id}
                href={`/areas/${area.slug}`}
                className="inline-flex items-center gap-2 rounded-xl border border-amber/30 bg-white px-4 py-3 text-sm font-bold text-ink transition-all hover:-translate-y-0.5 hover:border-amber hover:bg-cream hover:shadow-card"
              >
                <MapPin size={16} className="text-amber-700" />
                {area.name}
              </Link>
            ))}
          </div>
          <div className="mt-12">
            <CoverageMap latitude={settings.latitude} longitude={settings.longitude} label="هشترود، میانه، مراغه و مسیرهای اطراف" />
          </div>
        </div>
      </section>

      {/* ── گالری تصاویر واقعی ──────────────────────────────────── */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">
                <span className="h-px w-7 bg-amber" />
                تصاویر واقعی
              </span>
              <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
                نگاهی به عملیات امداد ما
              </h2>
              <p className="mt-3 max-w-2xl text-ink/65">
                تصاویر واقعی خودروبر، یدک‌کش، مکانیک سیار و تجهیزات امداد در مسیرهای هشترود و جاده‌های اطراف.
              </p>
            </div>
            <Link href="/gallery" className="btn-outline w-fit">
              مشاهده همه تصاویر
              <ArrowLeft size={17} />
            </Link>
          </div>
          <PhotoGallery photos={gallery} limit={8} />
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <div className="text-center">
            <span className="eyebrow justify-center">
              <span className="h-px w-7 bg-amber" />
              فرایند درخواست
            </span>
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">سه گام تا رسیدن امدادگر</h2>
            <p className="mt-4 text-ink/70">هماهنگی ساده و سریع، بدون اتلاف وقت در لحظات حساس.</p>
          </div>
          <div className="relative mt-12 grid gap-6 md:grid-cols-3">
            <div className="absolute right-[16%] top-6 hidden h-0.5 w-[68%] bg-amber/25 md:block" aria-hidden="true" />
            {[
              { step: "۱", title: "تماس با امداد خودرو", text: "با شماره امداد تماس بگیرید و مشکل خودرو را به‌طور خلاصه توضیح دهید." },
              { step: "۲", title: "اعلام موقعیت و نوع خودرو", text: "نشانی دقیق، مدل خودرو و وضعیت خرابی را اعلام تا مناسب‌ترین ناوگان هماهنگ شود." },
              { step: "۳", title: "اعزام و انجام خدمت", text: "امدادگر به محل می‌رسد، بررسی اولیه را انجام می‌دهد و خدمت مورد نیاز را ارائه می‌کند." },
            ].map((item) => (
              <div key={item.step} className="relative z-10 rounded-2xl border-2 border-amber/25 bg-white p-6 text-center shadow-card">
                <span className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-amber text-lg font-black text-ink">
                  {item.step}
                </span>
                <h3 className="text-base font-black text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-ink/70">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── سوالات متداول ───────────────────────────────────────── */}
      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <span className="eyebrow">
              <span className="h-px w-7 bg-amber" />
              راهنمای سریع
            </span>
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
              سوالات متداول امداد خودرو
            </h2>
            <p className="mt-4 leading-8 text-ink/70">
              پاسخ سوالاتی که پیش از درخواست امداد برای رانندگان پیش می‌آید.
            </p>
            <div className="mt-8 rounded-2xl border-2 border-amber/40 bg-cream p-6">
              <PhoneCall size={26} className="mb-4 text-amber-700" />
              <p className="text-sm leading-7 text-ink/70">سوال دیگری دارید؟ با امداد تماس بگیرید.</p>
              <a href={telHref(settings.phonePrimary)} className="mt-4 inline-block text-xl font-black text-ink" dir="ltr">
                {displayPhone(settings.phonePrimary)}
              </a>
            </div>
            <JsonLd data={faqSchema(faqs)} />
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* ── وبلاگ ───────────────────────────────────────────────── */}
      {isNavVisible(settings.hiddenNav, "blog") && (
        <section className="section bg-white">
          <div className="container-x">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow">
                  <span className="h-px w-7 bg-amber" />
                  جدیدترین مقالات
                </span>
                <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">راهنمای رانندگان</h2>
              </div>
              <Link href="/blog" className="btn-outline w-fit">
                مشاهده همه مطالب
                <ArrowLeft size={17} />
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {posts.slice(0, 3).map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="card group overflow-hidden">
                  <div className="relative h-36 overflow-hidden bg-gradient-to-br from-navy to-ink">
                    {post.coverImage ? (
                      <Image
                        src={safeImageSrc(post.coverImage, "/og.png")}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <>
                        <div className="grid-pattern absolute inset-0 opacity-50" aria-hidden="true" />
                        <Truck size={64} strokeWidth={1} className="absolute bottom-4 left-6 text-amber/60 transition-transform group-hover:scale-110" />
                      </>
                    )}
                    <span className="absolute right-4 top-4 rounded-lg bg-ink/70 px-3 py-1 text-[11px] font-bold text-white backdrop-blur">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="flex items-center gap-2 text-[11px] font-semibold text-ink/65">
                      <span>{formatDate(post.date)}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock3 size={12} />
                        {readingTime(post.content)} دقیقه
                      </span>
                    </p>
                    <h3 className="mt-2 line-clamp-2 text-base font-black leading-6 text-ink group-hover:text-navy">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink/65">{post.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── تماس و ثبت درخواست ──────────────────────────────────── */}
      <section className="bg-white pb-16 sm:pb-24">
        <div className="container-x">
          <div className="rounded-3xl bg-ink px-6 py-12 text-white sm:px-10 sm:py-14">
            <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
              <div>
                <span className="eyebrow eyebrow-light">
                  <span className="h-px w-7 bg-amber" />
                  همیشه پاسخگو هستیم
                </span>
                <h2 className="text-3xl font-black tracking-tight sm:text-4xl">در مسیر تنها نمانید</h2>
                <p className="mt-4 max-w-lg leading-8 text-white/65">
                  تیم {settings.businessName} در تمام ساعات شبانه‌روز آماده اعزام به محل شماست. تماس بگیرید یا درخواست خود را ثبت کنید.
                </p>
                <div className="mt-8 space-y-4 rounded-2xl bg-white/5 p-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm text-white/60">ساعات پاسخگویی</span>
                    <span className="text-sm font-bold">{settings.hours}</span>
                  </div>
                  <div className="h-px bg-white/10" />
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm text-white/60">محدوده خدمت رسانی</span>
                    <span className="text-left text-sm font-bold">هشترود، میانه، مراغه، چارایماق، قره چمن و مسیرهای اطراف</span>
                  </div>
                  <div className="h-px bg-white/10" />
                  <a href={telHref(settings.phonePrimary)} className="flex items-center gap-3 text-2xl font-black text-amber" dir="ltr">
                    <PhoneCall size={24} />
                    {displayPhone(settings.phonePrimary)}
                  </a>
                </div>
                <a
                  href={whatsappHref(settings.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/20"
                >
                  <MessageCircle size={17} />
                  ارسال پیام در واتساپ
                </a>
              </div>
              <LeadForm services={services} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
