import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3, PhoneCall, Tag, UserRound } from "lucide-react";
import ArticleContent from "@/components/ArticleContent";
import JsonLd from "@/components/JsonLd";
import PersianPhone from "@/components/PersianPhone";
import ShareButtons from "@/components/ShareButtons";
import { parseArticle, readingTime, type ArticleBlock } from "@/lib/article";
import { getPostBySlug, getPosts, getSettings } from "@/lib/data";
import { safeImageSrc } from "@/lib/images";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { displayPhone, formatDate, telHref } from "@/lib/utils";

export const revalidate = 300;

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const [post, settings] = await Promise.all([getPostBySlug(slug), getSettings()]);
  if (!post) notFound();

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  const image = post.coverImage || "/og.png";

  return {
    title,
    description,
    keywords: post.tags?.length ? post.tags : undefined,
    authors: [{ name: post.author || settings.manager || settings.businessName }],
    alternates: { canonical: post.canonical || `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      modifiedTime: post.updatedAt,
      tags: post.tags,
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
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

  const blocks = parseArticle(post.content);
  const headings = blocks.filter(
    (block): block is Extract<ArticleBlock, { type: "heading" }> => block.type === "heading",
  );
  const minutes = readingTime(post.content);

  const related = posts
    .filter((item) => item.id !== post.id)
    .sort(
      (a, b) =>
        Number(b.category === post.category) - Number(a.category === post.category) ||
        b.date.localeCompare(a.date),
    )
    .slice(0, 3);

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
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/60">
            <span className="inline-flex items-center gap-1.5">
              <UserRound size={14} className="text-amber" />
              {post.author || settings.manager || settings.businessName}
            </span>
            <span>{formatDate(post.date)}</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 size={14} className="text-amber" />
              {minutes} دقیقه مطالعه
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <article className="card p-6 sm:p-9">
            {post.coverImage && (
              <div className="relative mb-7 aspect-[16/9] overflow-hidden rounded-xl bg-mist">
                <Image
                  src={safeImageSrc(post.coverImage, "/og.png")}
                  alt={post.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover"
                  priority
                />
              </div>
            )}

            <p className="border-r-4 border-amber pr-4 text-base font-semibold leading-8 text-ink/75">{post.excerpt}</p>

            <ArticleContent blocks={blocks} />

            {post.tags?.length ? (
              <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-ink/10 pt-6">
                <Tag size={15} className="text-ink/45" />
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-mist px-3 py-1 text-[11px] font-bold text-ink/65">
                    #{tag}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="mt-6">
              <ShareButtons title={post.title} />
            </div>

            <div className="mt-9 rounded-2xl bg-mist p-6">
              <h2 className="text-lg font-black text-ink">به کمک امداد نیاز دارید؟</h2>
              <p className="mt-2 text-sm leading-7 text-ink/70">
                امداد خودرو هشترود شبانه‌روزی در هشترود و مسیرهای اطراف آماده اعزام است.
              </p>
              <a href={telHref(settings.phonePrimary)} className="btn-primary mt-4">
                <PhoneCall size={17} />
                تماس فوری <PersianPhone value={settings.phonePrimary} />
              </a>
            </div>
          </article>

          <aside className="space-y-6">
            {headings.length > 0 && (
              <div className="card p-6">
                <h2 className="text-lg font-black text-ink">فهرست مطالب</h2>
                <ol className="mt-4 space-y-2 text-sm leading-6">
                  {headings.map((heading) => (
                    <li key={heading.id} className={heading.level === 3 ? "pr-4" : ""}>
                      <a href={`#${heading.id}`} className="text-ink/65 transition-colors hover:text-navy">
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="card p-6">
              <h2 className="text-lg font-black text-ink">مقالات مرتبط</h2>
              <div className="mt-4 space-y-4">
                {related.map((item) => (
                  <Link key={item.id} href={`/blog/${item.slug}`} className="group flex gap-3">
                    {item.coverImage ? (
                      <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-mist">
                        <Image
                          src={safeImageSrc(item.coverImage, "/og.png")}
                          alt={item.title}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </span>
                    ) : (
                      <span className="flex h-16 w-20 shrink-0 items-center justify-center rounded-lg bg-navy/5 text-[10px] font-bold text-navy/50">
                        مقاله
                      </span>
                    )}
                    <span className="min-w-0">
                      <span className="block text-[11px] font-semibold text-ink/55">{formatDate(item.date)}</span>
                      <span className="mt-1 line-clamp-2 block text-sm font-bold leading-6 text-ink group-hover:text-navy">
                        {item.title}
                      </span>
                    </span>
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
