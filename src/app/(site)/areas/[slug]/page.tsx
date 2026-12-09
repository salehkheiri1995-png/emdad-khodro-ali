import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MapPin, PhoneCall } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import ServiceCard from "@/components/ServiceCard";
import { getAreaBySlug, getAreas, getServices, getSettings } from "@/lib/data";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { displayPhone, telHref, whatsappHref } from "@/lib/utils";
import PersianPhone from "@/components/PersianPhone";

export const revalidate = 300;

function serviceLabel(title: string): string {
  return title.replace(/هشترود/g, "").replace(/\s{2,}/g, " ").trim();
}

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const areas = await getAreas();
  return areas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const area = await getAreaBySlug(slug);
  if (!area) return { title: "منطقه پیدا نشد" };
  const title = area.h1 || `امداد خودرو و یدک کش در ${area.name}`;
  const description =
    area.seoDescription ||
    `امداد خودرو شبانه‌روزی در ${area.name}: خودروبر، یدک‌کش، مکانیک سیار، باتری به باتری و پنچرگیری. ${area.description}`;
  return {
    title: { absolute: `${title} | خودروبر و مکانیک سیار` },
    description,
    alternates: { canonical: `/areas/${area.slug}` },
    openGraph: {
      title,
      description: area.seoDescription || `خودروبر، یدک‌کش و مکانیک سیار شبانه‌روزی در ${area.name}.`,
      url: `/areas/${area.slug}`,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: title }],
    },
  };
}

export default async function AreaPage({ params }: Params) {
  const { slug } = await params;
  const [area, areas, services, settings] = await Promise.all([
    getAreaBySlug(slug),
    getAreas(),
    getServices(),
    getSettings(),
  ]);
  if (!area) notFound();

  const others = areas.filter((item) => item.id !== area.id);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "خانه", path: "/" },
          { name: "مناطق تحت پوشش", path: "/areas" },
          { name: area.name, path: `/areas/${area.slug}` },
        ])}
      />
      {area.faqs?.length ? <JsonLd data={faqSchema(area.faqs)} /> : null}
      <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-20">
        <div className="grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative">
          <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-white/60" aria-label="مسیر صفحه">
            <Link href="/" className="hover:text-amber">خانه</Link>
            <span>/</span>
            <Link href="/areas" className="hover:text-amber">مناطق تحت پوشش</Link>
            <span>/</span>
            <span className="text-white/80">{area.name}</span>
          </nav>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-amber">
            <MapPin size={14} />
            منطقه تحت پوشش
          </span>
          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
            {area.h1 || `امداد خودرو و یدک کش در ${area.name}`}
          </h1>
          <p className="mt-5 max-w-2xl leading-8 text-white/65">{area.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={telHref(settings.phonePrimary)} className="btn-primary">
              <PhoneCall size={18} />
              تماس فوری <PersianPhone value={settings.phonePrimary} />
            </a>
            <a href={whatsappHref(settings.whatsapp, `درخواست امداد در ${area.name}`)} target="_blank" rel="noopener noreferrer" className="btn-dark">
              درخواست در واتساپ
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="text-2xl font-black text-ink">خدمات امداد خودرو و یدک کش در {area.name}</h2>
              <p className="mt-4 leading-8 text-ink/65">
                اگر خودرو شما در {area.name} یا مسیرهای منتهی به آن دچار نقص فنی، پنچری یا نیاز به حمل داشته باشد، تیم امداد خودرو هشترود با هماهنگی تلفنی به محل اعزام میشود. نوع خدمت بر اساس شرایط خودرو و موقعیت شما انتخاب میشود.
              </p>
              {area.content ? (
                <div className="mt-4 space-y-4 text-base leading-8 text-ink/75">
                  {area.content.split("\n\n").map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              ) : null}
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "اعزام شبانه‌روزی و بدون تعطیلی",
                  "خودروبر کفی و یدک‌کش",
                  "مکانیک سیار و باتری به باتری",
                  "پنچرگیری و تعویض زاپاس",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 rounded-xl bg-white p-4 text-sm font-semibold text-ink/75 shadow-card">
                    <CheckCircle2 size={18} className="shrink-0 text-teal" />
                    {item}
                  </li>
                ))}
              </ul>
              <h2 className="mt-10 text-2xl font-black text-ink">مسیرها و نشانه‌های {area.name}</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {area.routes?.length ? (
                  <div className="rounded-xl bg-white p-5 shadow-card">
                    <h3 className="text-sm font-black text-ink">مسیرهای تحت پوشش</h3>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-ink/70">
                      {area.routes.map((route) => (
                        <li key={route} className="flex items-start gap-2">
                          <CheckCircle2 size={16} className="mt-1 shrink-0 text-teal" />
                          {route}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {area.landmarks?.length ? (
                  <div className="rounded-xl bg-white p-5 shadow-card">
                    <h3 className="text-sm font-black text-ink">نشانه‌های محلی</h3>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-ink/70">
                      {area.landmarks.map((landmark) => (
                        <li key={landmark} className="flex items-start gap-2">
                          <MapPin size={16} className="mt-1 shrink-0 text-amber-700" />
                          {landmark}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>

              {area.faqs?.length ? (
                <div className="mt-10">
                  <h2 className="text-2xl font-black text-ink">
                    سؤالات متداول امداد خودرو در {area.name}
                  </h2>
                  <div className="mt-5 space-y-4">
                    {area.faqs.map((faq) => (
                      <div key={faq.question} className="rounded-xl bg-white p-5 shadow-card">
                        <h3 className="text-sm font-black text-ink">{faq.question}</h3>
                        <p className="mt-2 text-sm leading-7 text-ink/75">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="mt-10">
                <h2 className="text-2xl font-black text-ink">خدمات مرتبط در {area.name}</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {services.map((service) => (
                    <Link
                      key={service.id}
                      href={`/services/${service.slug}`}
                      className="rounded-lg border border-ink/10 bg-white px-3 py-2 text-xs font-bold text-ink/70 hover:border-amber hover:text-ink"
                    >
                      {serviceLabel(service.title)} در {area.name}
                    </Link>
                  ))}
                </div>
              </div>

              <h2 className="mt-10 text-2xl font-black text-ink">سایر مناطق تحت پوشش</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {others.map((item) => (
                  <Link key={item.id} href={`/areas/${item.slug}`} className="rounded-lg border border-ink/10 bg-white px-3 py-2 text-xs font-bold text-ink/70 hover:border-amber hover:text-ink">
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="card h-fit p-6">
              <h2 className="text-lg font-black text-ink">درخواست امداد در {area.name}</h2>
              <p className="mt-2 text-sm leading-7 text-ink/70">
                برای هماهنگی سریع، موقعیت دقیق و نوع خرابی را هنگام تماس اعلام کنید.
              </p>
              <div className="mt-4 space-y-2">
                {settings.phones.slice(0, 3).map((phone) => (
                  <a key={phone} href={telHref(phone)} className="flex items-center justify-between rounded-xl bg-mist px-4 py-3 text-sm font-bold text-ink hover:bg-amber/15" dir="ltr">
                    {displayPhone(phone)}
                    <PhoneCall size={16} className="text-amber-700" />
                  </a>
                ))}
              </div>
              <Link href="/contact" className="btn-primary mt-4 w-full">
                ثبت درخواست تماس
                <ArrowLeft size={16} />
              </Link>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="mb-6 text-2xl font-black text-ink">خدمات قابل ارائه در {area.name}</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
