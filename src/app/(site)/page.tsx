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
  PhoneCall,
  Search,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import LeadForm from "@/components/LeadForm";
import ServiceCard from "@/components/ServiceCard";
import { getAreas, getFaqs, getPosts, getServices, getSettings } from "@/lib/data";
import { readingTime } from "@/lib/article";
import { faqSchema } from "@/lib/schema";
import { displayPhone, formatDate, telHref, toPersianDigits, whatsappHref } from "@/lib/utils";
import { safeImageSrc } from "@/lib/images";
import { isNavVisible } from "@/lib/nav";
import PersianPhone from "@/components/PersianPhone";

export const revalidate = 300;

export default async function HomePage() {
  const [settings, services, areas, faqs, posts] = await Promise.all([
    getSettings(),
    getServices(),
    getAreas(),
    getFaqs(),
    getPosts(),
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="grid-pattern absolute inset-0 opacity-55" aria-hidden="true" />
        <div className="absolute -left-28 top-8 h-72 w-72 rounded-full bg-amber/15 blur-3xl" aria-hidden="true" />
        <div className="absolute -right-24 bottom-4 h-56 w-56 rounded-full bg-teal/10 blur-3xl" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink/30" aria-hidden="true" />

        <div className="container-x relative grid gap-14 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold ring-1 ring-inset ring-white/15">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
              </span>
              پاسخگویی ۲۴ ساعته؛ حتی روزهای تعطیل
            </span>

            <h1 className="mt-7 text-4xl font-black leading-[1.2] tracking-tight sm:text-5xl lg:text-[3.6rem]">
              {settings.heroTitle}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
              {settings.heroText}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={telHref(settings.phonePrimary)} className="btn-primary text-base">
                <PhoneCall size={19} />
                تماس فوری <PersianPhone value={settings.phonePrimary} />
              </a>
              <a
                href={whatsappHref(settings.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dark text-base"
              >
                <Sparkles size={19} />
                ارسال پیام در واتساپ
              </a>
              {isNavVisible(settings.hiddenNav, "track") && (
                <Link href="/track" className="btn-dark text-base">
                  <Search size={19} />
                  پیگیری درخواست
                </Link>
              )}
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-white/70">
              {["اعزام سریع به محل", "حمل ایمن و اصولی", "پوشش شهری و بین‌شهری"].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-amber" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-bl from-amber/20 via-transparent to-teal/15 blur-2xl" aria-hidden="true" />
            <div className="relative rounded-3xl border border-white/15 bg-white/10 p-5 shadow-float backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white/60">پوشش خدمات امداد</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal/15 px-3 py-1 text-[11px] font-bold text-teal">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                  شبانه‌روزی
                </span>
              </div>

              <div className="relative my-6 aspect-[16/7] w-full overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src={safeImageSrc(settings.heroImage, "/images/hero.webp")}
                  alt={`${settings.businessName} — ${settings.tagline}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>

              <div className="rounded-2xl bg-ink/40 p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-white/60">
                  <span>محدوده خدمت</span>
                  <span className="text-amber">۲۴/۷</span>
                </div>
                <div className="mt-3 rounded-xl bg-white/5 px-3 py-2 text-[11px] font-semibold leading-5 text-white/70">
                  هشترود، قره‌آغاج، نظرکهریزی، تیکمه‌داش، بستان‌آباد و آزادراه پیامبر اعظم
                </div>
                <p className="mt-3 text-[11px] leading-5 text-white/60">
                  زمان دقیق بر اساس موقعیت و نوع خدمت هنگام تماس اعلام میشود.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                {[
                  { icon: Truck, label: "خودروبر" },
                  { icon: ShieldCheck, label: "ایمنی" },
                  { icon: Clock3, label: "شبانه‌روزی" },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl bg-white/5 p-3">
                    <item.icon size={20} className="mx-auto mb-2 text-amber" />
                    <span className="text-[11px] font-bold text-white/70">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-white/60">مدیریت: {settings.manager}</p>
          </div>
        </div>
      </section>

      <section className="border-b border-ink/5 bg-white">
        <div className="container-x grid gap-4 py-7 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { value: "۲۴/۷", label: "پاسخگویی شبانه‌روزی" },
            { value: toPersianDigits(String(services.length)), label: "خدمت تخصصی امداد" },
            { value: toPersianDigits(String(settings.phones.length)), label: "شماره تماس فعال" },
            { value: toPersianDigits(String(areas.length)), label: "مناطق تحت پوشش" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-4 px-2">
              <span className="text-3xl font-black text-navy">{stat.value}</span>
              <span className="text-sm font-semibold leading-6 text-ink/65">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-ink/5 bg-white py-8">
        <div className="container-x">
          <p className="mb-4 text-xs font-black text-ink/55">دسترسی سریع</p>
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
              className="group flex items-center gap-4 rounded-2xl border border-ink/10 bg-mist p-5 transition-colors hover:border-amber hover:bg-amber/10"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber/15 text-navy transition-colors group-hover:bg-amber">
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

      <section id="services" className="section">
        <div className="container-x">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl text-right">
              <span className="eyebrow"><span className="h-px w-7 bg-amber" />خدمات ما</span>
              <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
                انتخاب سریع خدمت امداد خودرو
              </h2>
              <p className="mt-4 text-ink/70">روی هر خدمت بزنید تا جزئیات و مسیر تماس را ببینید.</p>
            </div>
            <Link href="/services" className="btn-outline w-fit">
              مشاهده همه خدمات
              <ArrowLeft size={17} />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow">
              <span className="h-px w-7 bg-amber" />
              درباره امداد علی
            </span>
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
              همراه مطمئن رانندگان در هشترود و جادههای اطراف
            </h2>
            <p className="mt-5 text-base leading-8 text-ink/65">
              امداد خودرو علی با مدیریت {settings.manager}، برای ارائه خدمات خودروبر، یدک‌کش و مکانیک سیار در هشترود و مسیرهای اطراف فعالیت میکند. هدف ما رسیدن سریع، تصمیمگیری درست در محل و جابهجایی ایمن خودرو است.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Clock3, title: "شبانه‌روزی", text: "پاسخگویی در تمام ساعات" },
                { icon: BadgeCheck, title: "شفافیت", text: "اعلام شرایط پیش از اعزام" },
                { icon: ShieldCheck, title: "ایمنی", text: "رعایت اصول امداد جادهای" },
              ].map((item) => (
                <div key={item.title} className="rounded-xl bg-mist p-4">
                  <item.icon size={22} className="mb-3 text-amber" />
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

          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy to-ink p-8 text-white sm:p-10">
            <div className="grid-pattern absolute inset-0 opacity-40" aria-hidden="true" />
            <div className="relative">
              <Truck size={54} strokeWidth={1.2} className="mb-8 text-amber" />
              <h3 className="text-2xl font-black">برای هر شرایطی، یک راهحل مطمئن</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                خودرو روشن نمیشود؟ در جاده متوقف شدهاید؟ نیاز به حمل ایمن خودرو دارید؟ تیم امداد علی با تجهیزات مناسب به محل شما اعزام میشود.
              </p>
              <div className="mt-8 space-y-3">
                {[
                  "اعزام مکانیک سیار در صورت امکان تعمیر در محل",
                  "اعزام خودروبر کفی برای حمل ایمن خودرو",
                  "هماهنگی شفاف هزینه پیش از حرکت",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm text-white/85">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-amber" />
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

      <section className="section bg-mist">
        <div className="container-x">
          <div className="text-right">
            <span className="eyebrow"><span className="h-px w-7 bg-amber" />مناطق تحت پوشش</span>
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">همیشه نزدیک شما</h2>
            <p className="mt-4 max-w-2xl text-ink/70">
              اعزام شبانه‌روزی در هشترود، آزادراه پیامبر اعظم و مسیرهای اطراف.
            </p>
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            {areas.map((area) => (
              <Link
                key={area.id}
                href={`/areas/${area.slug}`}
                className="inline-flex items-center gap-2 rounded-xl border border-ink/10 bg-white px-4 py-3 text-sm font-bold text-ink transition-all hover:-translate-y-0.5 hover:border-amber hover:shadow-card"
              >
                <MapPin size={16} className="text-amber" />
                {area.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <div className="text-center">
            <span className="eyebrow justify-center"><span className="h-px w-7 bg-amber" />فرایند درخواست</span>
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">سه گام تا رسیدن امدادگر</h2>
            <p className="mt-4 text-ink/70">هماهنگی ساده و سریع، بدون اتلاف وقت در لحظات حساس.</p>
          </div>
          <div className="relative mt-12 grid gap-6 md:grid-cols-3">
            <div className="absolute right-[16%] top-6 hidden h-0.5 w-[68%] bg-amber/25 md:block" aria-hidden="true" />
            {[
              { step: "۱", title: "تماس با امداد خودرو", text: "با شماره امداد تماس بگیرید و مشکل خودرو را بهطور خلاصه توضیح دهید." },
              { step: "۲", title: "اعلام موقعیت و نوع خودرو", text: "نشانی دقیق، مدل خودرو و وضعیت خرابی را اعلام تا مناسبترین ناوگان هماهنگ شود." },
              { step: "۳", title: "اعزام و انجام خدمت", text: "امدادگر به محل میرسد، بررسی اولیه را انجام میدهد و خدمت مورد نیاز را ارائه میکند." },
            ].map((item) => (
              <div key={item.step} className="card relative z-10 p-6 text-center">
                <span className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-ink text-lg font-black text-amber">
                  {item.step}
                </span>
                <h3 className="text-base font-black text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-ink/70">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <span className="eyebrow"><span className="h-px w-7 bg-amber" />راهنمای سریع</span>
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
              سوالات متداول امداد خودرو
            </h2>
            <p className="mt-4 leading-8 text-ink/70">
              پاسخ سوالاتی که پیش از درخواست امداد برای رانندگان پیش میآید.
            </p>
            <div className="mt-8 rounded-2xl bg-ink p-6 text-white">
              <PhoneCall size={26} className="mb-4 text-amber" />
              <p className="text-sm leading-7 text-white/70">سوال دیگری دارید؟ با امداد تماس بگیرید.</p>
              <a href={telHref(settings.phonePrimary)} className="mt-4 inline-block text-xl font-black text-amber" dir="ltr">
                {displayPhone(settings.phonePrimary)}
              </a>
            </div>
            <JsonLd data={faqSchema(faqs)} />
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {isNavVisible(settings.hiddenNav, "blog") && (
        <section className="section bg-white">
          <div className="container-x">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow"><span className="h-px w-7 bg-amber" />جدیدترین مقالات</span>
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

      <section className="section bg-ink text-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <span className="eyebrow eyebrow-light"><span className="h-px w-7 bg-amber" />همیشه پاسخگو هستیم</span>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">در مسیر تنها نمانید</h2>
            <p className="mt-4 max-w-lg leading-8 text-white/65">
              تیم امداد خودرو علی در تمام ساعات شبانه‌روز آماده اعزام به محل شماست. تماس بگیرید یا درخواست خود را ثبت کنید.
            </p>
            <div className="mt-8 space-y-4 rounded-2xl bg-white/5 p-6">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-white/60">ساعات پاسخگویی</span>
                <span className="text-sm font-bold">{settings.hours}</span>
              </div>
              <div className="h-px bg-white/10" />
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-white/60">محدوده خدمت رسانی</span>
                <span className="text-left text-sm font-bold">هشترود و مسیرهای اطراف</span>
              </div>
              <div className="h-px bg-white/10" />
              <a href={telHref(settings.phonePrimary)} className="flex items-center gap-3 text-2xl font-black text-amber" dir="ltr">
                <PhoneCall size={24} />
                {displayPhone(settings.phonePrimary)}
              </a>
            </div>
          </div>
          <LeadForm services={services} />
        </div>
      </section>
    </>
  );
}
