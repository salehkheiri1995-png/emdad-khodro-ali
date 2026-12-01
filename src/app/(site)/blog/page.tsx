import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Truck } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { getPosts } from "@/lib/data";
import { breadcrumbSchema } from "@/lib/schema";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "وبلاگ امداد خودرو | راهنمای رانندگان و ایمنی جاده",
  description:
    "مقالات آموزشی امداد خودرو علی درباره ایمنی جاده، نگهداری خودرو، مکانیک سیار، خودروبر و حمل ایمن خودرو در هشت رود.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts();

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
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="card group overflow-hidden">
                <div className="relative h-40 overflow-hidden bg-gradient-to-br from-navy to-ink">
                  <div className="grid-pattern absolute inset-0 opacity-50" aria-hidden="true" />
                  <Truck size={74} strokeWidth={1} className="absolute bottom-4 left-6 text-amber/60 transition-transform group-hover:scale-110" />
                  <span className="absolute right-4 top-4 rounded-lg bg-white/10 px-3 py-1 text-[11px] font-bold text-white">
                    {post.category}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-semibold text-ink/65">{formatDate(post.date)}</p>
                  <h2 className="mt-2 line-clamp-2 text-base font-black leading-6 text-ink group-hover:text-navy">
                    {post.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink/65">{post.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-navy">
                    ادامه مطلب
                    <ArrowLeft size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
