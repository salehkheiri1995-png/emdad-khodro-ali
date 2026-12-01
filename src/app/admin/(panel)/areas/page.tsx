import EntityManager, { type AdminEntity, type Field } from "@/components/admin/EntityManager";
import { getAreas } from "@/lib/data";

export const dynamic = "force-dynamic";

const fields: Field[] = [
  { key: "name", label: "نام منطقه", placeholder: "قره‌آغاج" },
  {
    key: "slug",
    label: "شناسه URL (انگلیسی)",
    placeholder: "ghareh-aghaj",
    help: "در آدرس صفحه استفاده می‌شود؛ فقط حروف انگلیسی و خط تیره.",
  },
  { key: "description", label: "توضیح منطقه", type: "textarea", rows: 4, full: true },
  { key: "published", label: "انتشار", type: "checkbox" },
];

export default async function AdminAreasPage() {
  const areas = await getAreas(true);
  return (
    <EntityManager
      title="مدیریت مناطق"
      description="مناطق تحت پوشش را اضافه، ویرایش یا حذف کنید. هر منطقه صفحه اختصاصی خود را دارد."
      endpoint="/api/areas"
      titleKey="name"
      subtitleKey="slug"
      fields={fields}
      initialItems={areas as unknown as AdminEntity[]}
    />
  );
}
