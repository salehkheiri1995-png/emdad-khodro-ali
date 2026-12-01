import EntityManager, { type AdminEntity, type Field } from "@/components/admin/EntityManager";
import { getPosts } from "@/lib/data";

export const dynamic = "force-dynamic";

const fields: Field[] = [
  { key: "title", label: "عنوان مقاله", full: true },
  { key: "slug", label: "شناسه URL (انگلیسی)", placeholder: "mountain-road-safety" },
  { key: "category", label: "دستهبندی", placeholder: "ایمنی و نگهداری خودرو" },
  { key: "excerpt", label: "خلاصه مقاله", type: "textarea", rows: 2, full: true },
  { key: "content", label: "متن مقاله (پاراگرافها را با خط خالی جدا کنید)", type: "textarea", rows: 10, full: true },
  { key: "date", label: "تاریخ (میلادی YYYY-MM-DD)", placeholder: "2026-09-16" },
  { key: "published", label: "انتشار", type: "checkbox" },
];

export default async function AdminPostsPage() {
  const posts = await getPosts(true);
  return (
    <EntityManager
      title="مدیریت مقالات"
      description="مقالات وبلاگ را برای سئو و جذب مخاطب مدیریت کنید."
      endpoint="/api/posts"
      fields={fields}
      initialItems={posts as unknown as AdminEntity[]}
      subtitleKey="category"
    />
  );
}
