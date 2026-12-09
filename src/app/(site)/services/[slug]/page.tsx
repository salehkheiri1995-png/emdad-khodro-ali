import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, PhoneCall } from "lucide-react";
import IconBadge from "@/components/IconBadge";
import JsonLd from "@/components/JsonLd";
import LeadForm from "@/components/LeadForm";
import PhotoGallery from "@/components/PhotoGallery";
import { getAreas, getGallery, getServiceBySlug, getServices, getSettings } from "@/lib/data";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { displayPhone, telHref, whatsappHref } from "@/lib/utils";
import { safeImageSrc } from "@/lib/images";
import PersianPhone from "@/components/PersianPhone";

export const revalidate = 300;

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "خدمت پیدا نشد" };
  return {
    title: service.seoTitle || service.h1 || service.title,
    description: service.seoDescription || service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.seoTitle || service.h1 || service.title,
      description: service.seoDescription || service.summary,
      url: `/services/${service.slug}`,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: service.title }],
    },
  };
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const [service, services, settings, areas, gallery] = await Promise.all([
    getServiceBySlug(slug),
    getServices(),
    getSettings(),
    getAreas(),
    getGallery(),
  ]);
  if (!service) notFound();

  const others = services.filter((item) => item.id !== service.id).slice(0, 3);
  const serviceShort = service.title.replace(/هشترود/g, "").replace(/\s{2,}/g, " ").trim();
  const keyAreas = areas.filter((area) =>
    ["hashtrod", "mianeh", "maragheh", "bostanabad"].includes(area.slug),
  );

  return (
    <>
      <JsonLd data={serviceSchema(service, settings, areas)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "خانه", path: "/" },
          { name: "خدمات ما", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />

      <section className="relative overflow-hidden bg-ink py-14 text-white sm:py-20">
        <div className="grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative">
          <nav className="mb-7 flex flex-wrap items-center gap-2 text-xs text-white/60" aria-label="مسیر صفحه">
            <Link href="/" className="hover:text-amber">خانه</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-amber">خدمات ما</Link>
            <span>/</span>
            <span className="text-white/80">{service.title}</span>
          </nav>
          <div className="relative mb-10 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-white/10 sm:aspect-[21/9]">
            <Image
              src={safeImageSrc(service.image, "/images/hero.webp")}
              alt={service.title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-wrap items-start gap-5">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-amber text-ink">
              <IconBadge name={service.icon} size={30} />
            </span>
            <div>
              <h1 className="text-3xl font-black tracking-tight sm:text-5xl">
                {service.h1 || service.title}
              </h1>
              <p className="mt-4 max-w-2xl leading-8 text-white/65">{service.summary}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={telHref(settings.phonePrimary)} className="btn-primary">
              <PhoneCall size={18} />
              تماس فوری <PersianPhone value={settings.phonePrimary} />
            </a>
            <a href={whatsappHref(settings.whatsapp, `درخواست ${service.title}`)} target="_blank" rel="noopener noreferrer" className="btn-dark">
              درخواست در واتساپ
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <article>
            <h2 className="text-2xl font-black text-ink">درباره {service.title}</h2>
            <div className="mt-5 space-y-5 text-base leading-8 text-ink/70">
              {service.details.split("\n\n").map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h3 className="mt-10 text-xl font-black text-ink">این خدمت شامل چه مواردی است؟</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {service.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 rounded-xl bg-white p-4 text-sm font-semibold text-ink/75 shadow-card">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-teal" />
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-2xl border border-amber/30 bg-amber/10 p-6">
              <h3 className="text-lg font-black text-ink">برای این خدمت چه اطلاعاتی لازم است؟</h3>
              <p className="mt-2 text-sm leading-7 text-ink/70">
                موقعیت دقیق، نوع و مدل خودرو، شرح کوتاه خرابی و شماره تماس در دسترس را اعلام کنید. هزینه تقریبی پیش از اعزام اعلام میشود.
              </p>
              <a href={telHref(settings.phonePrimary)} className="btn-primary mt-5">
                <PhoneCall size={17} />
                درخواست امداد فوری
              </a>
            </div>

            <p className="mt-8 text-sm leading-7 text-ink/70">
              {serviceShort} فقط به شهر هشترود محدود نیست؛ این خدمت در{" "}
              {keyAreas.map((area, index) => (
                <span key={area.id}>
                  {index > 0 ? "، " : ""}
                  <Link
                    href={`/areas/${area.slug}`}
                    className="font-bold text-navy underline underline-offset-4 hover:text-ink"
                  >
                    {area.name}
                  </Link>
                </span>
              ))}{" "}
              و سایر مناطق و مسیرهای اطراف نیز به‌صورت شبانه‌روزی ارائه می‌شود.
            </p>

            <div className="mt-10 rounded-2xl border border-ink/10 bg-white p-6 shadow-card">
              <h3 className="text-lg font-black text-ink">مناطق تحت پوشش {service.title}</h3>
              <p className="mt-2 text-sm leading-7 text-ink/65">
                این خدمت در تمام مناطق زیر و مسیرهای بین آن‌ها به‌صورت شبانه‌روزی ارائه می‌شود:
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {areas.map((area) => (
                  <Link
                    key={area.id}
                    href={`/areas/${area.slug}`}
                    className="rounded-lg border border-amber/25 bg-cream px-3 py-1.5 text-xs font-bold text-ink transition-colors hover:border-amber hover:bg-amber/20"
                  >
                    امداد خودرو {area.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <h3 className="text-xl font-black text-ink">تصاویر واقعی از عملیات امداد</h3>
                <Link href="/gallery" className="text-sm font-bold text-royal hover:underline">
                  مشاهده گالری کامل
                </Link>
              </div>
              <PhotoGallery photos={gallery} limit={4} />
            </div>

            <div className="mt-10">
              <LeadForm services={services} />
            </div>
          </article>

          <aside className="space-y-6">
            <div className="card p-6">
              <h3 className="text-lg font-black text-ink">تماس سریع</h3>
              <p className="mt-2 text-sm leading-6 text-ink/65">شبانه‌روزی و بدون تعطیلی، آماده اعزام به محل شما.</p>
              <div className="mt-5 space-y-2">
                {settings.phones.map((phone) => (
                  <a key={phone} href={telHref(phone)} className="flex items-center justify-between rounded-xl bg-mist px-4 py-3 text-sm font-bold text-ink hover:bg-amber/15" dir="ltr">
                    <span>{displayPhone(phone)}</span>
                    <PhoneCall size={16} className="text-amber-700" />
                  </a>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-black text-ink">سایر خدمات</h3>
              <div className="mt-4 space-y-1">
                {others.map((item) => (
                  <Link key={item.id} href={`/services/${item.slug}`} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-ink/70 hover:bg-mist hover:text-ink">
                    <IconBadge name={item.icon} size={18} className="text-navy" />
                    <span className="flex-1">{item.title}</span>
                    <ArrowLeft size={15} />
                  </Link>
                ))}
              </div>
              <Link href="/services" className="mt-3 inline-flex text-sm font-bold text-navy underline underline-offset-4">
                مشاهده همه خدمات
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
