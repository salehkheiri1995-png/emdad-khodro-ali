import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock3, Truck } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { readingTime } from "@/lib/article";
import { getPosts } from "@/lib/data";
import { safeImageSrc } from "@/lib/images";
import { breadcrumbSchema } from "@/lib/schema";
import { formatDate } from "@/lib/utils";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "وبلاگ امداد خودرو | راهنمای رانندگان و ایمنی جاده",
  description:
    "مقالات آموزشی امداد خودرو هشترود درباره ایمنی جاده، نگهداری خودرو، مکانیک سیار، خودروبر و حمل ایمن خودرو در هشترود.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts();
  const sorted = [...posts].sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || b.date.localeCompare(a.date),
  );

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "خانه", path: "/" }, { name: "وبلاگ", path: "/blog" }])} />
      <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-20">
        <div className="grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative">
          <nav className="mb-6 flex items-center gap-2 text-xs text-white/60" aria-label="مسیر صفحه">
            <Link href="/" className="hover:text-amber">خانه</Link>
            <span>/</span>
            <span className="text-white/80">وبلاگ</span>
          </nav>
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">وبلاگ امداد خودرو</h1>
          <p className="mt-5 max-w-2xl leading-8 text-white/65">
            راهنمای رانندگان برای ایمنی در جاده، نگهداری خودرو و انتخاب درست خدمات امداد.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          {sorted.length === 0 ? (
            <div className="card p-10 text-center">
              <p className="text-lg font-black text-ink">هنوز مقاله‌ای منتشر نشده است.</p>
              <p className="mt-2 text-sm text-ink/65">مقالات جدید به‌زودی از همین صفحه منتشر می‌شوند.</p>
              <Link href="/contact" className="btn-primary mt-5">درخواست امداد</Link>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {sorted.map((post) => {
                const minutes = readingTime(post.content);
                return (
                  <Link key={post.id} href={`/blog/${post.slug}`} className="card group flex flex-col overflow-hidden">
                    <div className="relative h-44 overflow-hidden bg-gradient-to-br from-navy to-ink">
                      {post.coverImage ? (
                        <Image
                          src={safeImageSrc(post.coverImage, "/og.png")}
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <>
                          <div className="grid-pattern absolute inset-0 opacity-50" aria-hidden="true" />
                          <Truck size={74} strokeWidth={1} className="absolute bottom-4 left-6 text-amber/60 transition-transform group-hover:scale-110" />
                        </>
                      )}
                      <span className="absolute right-4 top-4 rounded-lg bg-ink/70 px-3 py-1 text-[11px] font-bold text-white backdrop-blur">
                        {post.category}
                      </span>
                      {post.featured && (
                        <span className="absolute left-4 top-4 rounded-lg bg-amber px-3 py-1 text-[10px] font-black text-ink">
                          ویژه
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-ink/55">
                        <span>{formatDate(post.date)}</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock3 size={12} />
                          {minutes} دقیقه
                        </span>
                      </div>
                      <h2 className="mt-2 line-clamp-2 text-base font-black leading-6 text-ink group-hover:text-navy">
                        {post.title}
                      </h2>
                      <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-ink/65">{post.excerpt}</p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-navy">
                        ادامه مطلب
                        <ArrowLeft size={15} />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
