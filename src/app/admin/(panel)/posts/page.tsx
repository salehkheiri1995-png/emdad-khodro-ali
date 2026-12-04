import EntityManager, { type AdminEntity, type Field } from "@/components/admin/EntityManager";
import { getPosts } from "@/lib/data";

export const dynamic = "force-dynamic";

const fields: Field[] = [
  { key: "title", label: "عنوان مقاله", full: true },
  {
    key: "slug",
    label: "شناسه URL (انگلیسی)",
    placeholder: "mountain-road-safety",
    help: "فقط حروف انگلیسی کوچک، عدد و خط تیره. این آدرس در گوگل ثبت می‌شود و بعداً تغییرش ندهید.",
  },
  { key: "category", label: "دسته‌بندی", placeholder: "ایمنی و نگهداری خودرو" },
  { key: "author", label: "نویسنده", placeholder: "امداد خودرو هشترود" },
  {
    key: "date",
    label: "تاریخ انتشار (YYYY-MM-DD)",
    placeholder: "2026-12-04",
    help: "تاریخ آینده = زمان‌بندی انتشار؛ تا آن روز در سایت نمایش داده نمی‌شود.",
  },
  { key: "coverImage", label: "تصویر شاخص مقاله", type: "image", full: true },
  { key: "excerpt", label: "خلاصه مقاله (برای کارت و متا)", type: "textarea", rows: 2, full: true },
  {
    key: "content",
    label: "متن مقاله",
    type: "textarea",
    rows: 14,
    full: true,
    help: "هر پاراگراف را با یک خط خالی جدا کنید. برای تیتر از ## و برای لیست از - در ابتدای خط استفاده کنید.",
  },
  {
    key: "tags",
    label: "تگ‌ها (با ویرگول جدا کنید)",
    type: "list",
    full: true,
    help: "مثال: ایمنی جاده، باد لاستیک، سفر زمستانی",
  },
  {
    key: "seoTitle",
    label: "عنوان سئو (اختیاری)",
    placeholder: "اگر خالی باشد از عنوان مقاله استفاده می‌شود",
    help: "۵۰ تا ۶۰ کاراکتر؛ کلیدواژه اصلی را اول بنویسید.",
  },
  {
    key: "seoDescription",
    label: "توضیح متا (اختیاری)",
    type: "textarea",
    rows: 2,
    full: true,
    help: "۱۴۰ تا ۱۶۰ کاراکتر؛ اگر خالی باشد از خلاصه مقاله استفاده می‌شود.",
  },
  {
    key: "canonical",
    label: "آدرس canonical (اختیاری)",
    placeholder: "https://emdadkhodroali.ir/blog/...",
    help: "فقط اگر نسخه اصلی مقاله جای دیگری است پر کنید.",
  },
  { key: "featured", label: "مقاله ویژه (نمایش برجسته)", type: "checkbox" },
  { key: "published", label: "انتشار", type: "checkbox" },
];

export default async function AdminPostsPage() {
  const posts = await getPosts(true);
  return (
    <>
      <div className="mb-5 rounded-2xl border border-amber/30 bg-amber/10 p-4 text-xs leading-6 text-ink/70">
        <p className="font-black text-ink">راهنمای سریع انتشار و سئو</p>
        <p className="mt-1">
          عنوان ۵۰ تا ۶۰ کاراکتر، توضیح متا ۱۴۰ تا ۱۶۰ کاراکتر، تصویر شاخص ۱۲۰۰×۶۳۰ و slug انگلیسی یکتا.
          تاریخ آینده یعنی انتشار زمان‌بندی‌شده. برای تیتر از <span dir="ltr">##</span> و برای لیست از{" "}
          <span dir="ltr">-</span> استفاده کنید.
        </p>
      </div>
      <EntityManager
        title="مدیریت مقالات و سئو"
        description="مقاله بنویسید، تصویر شاخص و متادیتای سئو را تنظیم کنید و با خیال راحت منتشر کنید."
        endpoint="/api/posts"
        fields={fields}
        initialItems={posts as unknown as AdminEntity[]}
        subtitleKey="category"
        previewBase="/blog"
      />
    </>
  );
}
