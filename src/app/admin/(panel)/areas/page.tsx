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
  { key: "description", label: "توضیح کوتاه منطقه (کارت و متا)", type: "textarea", rows: 3, full: true },
  {
    key: "h1",
    label: "عنوان H1 صفحه",
    full: true,
    help: "اگر خالی باشد «امداد خودرو و یدک کش در [نام منطقه]» استفاده می‌شود.",
  },
  {
    key: "content",
    label: "متن اصلی صفحه (پاراگراف‌ها را با یک خط خالی جدا کنید)",
    type: "textarea",
    rows: 14,
    full: true,
  },
  {
    key: "seoDescription",
    label: "توضیح متا (حدود ۱۵۰ کاراکتر)",
    type: "textarea",
    rows: 2,
    full: true,
  },
  { key: "routes", label: "مسیرهای تحت پوشش (با ویرگول جدا کنید)", type: "list", full: true, placeholder: "جاده هشترود - میانه, جاده هشترود - بستان‌آباد" },
  { key: "landmarks", label: "نشانه‌های محلی (با ویرگول جدا کنید)", type: "list", full: true, placeholder: "میدان اصلی, جاده صوفیلار" },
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
      previewBase="/areas"
    />
  );
}
