import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, PhoneCall } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { getPostBySlug, getPosts, getSettings } from "@/lib/data";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { displayPhone, formatDate, telHref } from "@/lib/utils";
import PersianPhone from "@/components/PersianPhone";

export const revalidate = 300;

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "مقاله پیدا نشد" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: post.title }],
    },
  };
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const [post, posts, settings] = await Promise.all([
    getPostBySlug(slug),
    getPosts(),
    getSettings(),
  ]);
  if (!post) notFound();

  const related = posts.filter((item) => item.id !== post.id).slice(0, 3);

  return (
    <>
      <JsonLd data={articleSchema(post, settings)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "خانه", path: "/" },
          { name: "وبلاگ", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />

      <section className="relative overflow-hidden bg-ink py-14 text-white sm:py-20">
        <div className="grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative max-w-4xl">
          <nav className="mb-7 flex flex-wrap items-center gap-2 text-xs text-white/60" aria-label="مسیر صفحه">
            <Link href="/" className="hover:text-amber">خانه</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-amber">وبلاگ</Link>
            <span>/</span>
            <span className="line-clamp-1 text-white/80">{post.title}</span>
          </nav>
          <span className="inline-flex rounded-full bg-amber/15 px-3 py-1 text-xs font-bold text-amber">{post.category}</span>
          <h1 className="mt-5 text-3xl font-black leading-[1.35] tracking-tight sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-sm text-white/60">{formatDate(post.date)}</p>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <article className="card p-6 sm:p-9">
            <p className="border-r-4 border-amber pr-4 text-base font-semibold leading-8 text-ink/75">{post.excerpt}</p>
            <div className="mt-7 space-y-5 text-base leading-8 text-ink/70">
              {post.content.split("\n\n").map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-9 rounded-2xl bg-mist p-6">
              <h2 className="text-lg font-black text-ink">به کمک امداد نیاز دارید؟</h2>
              <p className="mt-2 text-sm leading-7 text-ink/70">
                امداد خودرو علی شبانه‌روزی در هشترود و مسیرهای اطراف آماده اعزام است.
              </p>
              <a href={telHref(settings.phonePrimary)} className="btn-primary mt-4">
                <PhoneCall size={17} />
                تماس فوری <PersianPhone value={settings.phonePrimary} />
              </a>
            </div>
          </article>

          <aside className="space-y-6">
            <div className="card p-6">
              <h2 className="text-lg font-black text-ink">مقالات مرتبط</h2>
              <div className="mt-4 space-y-4">
                {related.map((item) => (
                  <Link key={item.id} href={`/blog/${item.slug}`} className="group block">
                    <p className="text-[11px] font-semibold text-ink/65">{formatDate(item.date)}</p>
                    <h3 className="mt-1 text-sm font-bold leading-6 text-ink group-hover:text-navy">{item.title}</h3>
                  </Link>
                ))}
              </div>
              <Link href="/blog" className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-navy">
                همه مقالات
                <ArrowLeft size={15} />
              </Link>
            </div>
            <div className="card bg-ink p-6 text-white">
              <h2 className="text-lg font-black">تماس با امداد</h2>
              <p className="mt-2 text-sm leading-6 text-white/60">پاسخگویی ۲۴ ساعته، بدون تعطیلی.</p>
              <a href={telHref(settings.phonePrimary)} className="mt-4 block text-xl font-black text-amber" dir="ltr">
                {displayPhone(settings.phonePrimary)}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
