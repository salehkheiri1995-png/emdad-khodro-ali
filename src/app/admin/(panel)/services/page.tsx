import EntityManager, { type AdminEntity, type Field } from "@/components/admin/EntityManager";
import { getServices } from "@/lib/data";
import type { IconName } from "@/lib/types";

export const dynamic = "force-dynamic";

const iconOptions: Array<{ value: IconName; label: string }> = [
  { value: "truck", label: "خودروبر / کفی" },
  { value: "tow", label: "یدک‌کش" },
  { value: "wrench", label: "مکانیک سیار" },
  { value: "battery", label: "باتری" },
  { value: "tire", label: "لاستیک" },
  { value: "route", label: "مسیر / بین‌شهری" },
  { value: "shield", label: "ایمنی" },
  { value: "fuel", label: "سوخت" },
  { value: "key", label: "کلید" },
];

const fields: Field[] = [
  { key: "title", label: "عنوان خدمت", placeholder: "خودروبر کفی هشترود" },
  { key: "h1", label: "عنوان H1 صفحه", full: true, help: "اگر خالی باشد عنوان خدمت استفاده می‌شود. مثال: خودروبر کفی در هشترود" },
  { key: "slug", label: "شناسه URL (انگلیسی)", placeholder: "flatbed-tow", help: "در آدرس صفحه استفاده میشود؛ فقط حروف انگلیسی و خط تیره." },
  { key: "summary", label: "خلاصه خدمت", type: "textarea", rows: 2, full: true },
  { key: "image", label: "تصویر خدمت", type: "image", full: true, help: "عکس را بارگذاری یا لینک تصویر را وارد کنید." },
  { key: "details", label: "توضیح کامل", type: "textarea", rows: 5, full: true },
  { key: "bullets", label: "مزایا (با ویرگول جدا کنید)", type: "list", full: true, placeholder: "کفی استاندارد, مهاربندی اصولی, پوشش بین‌شهری" },
  { key: "icon", label: "آیکون", type: "select", options: iconOptions },
  { key: "order", label: "ترتیب نمایش", type: "number" },
  { key: "published", label: "انتشار", type: "checkbox" },
  { key: "seoTitle", label: "عنوان سئو", full: true },
  { key: "seoDescription", label: "توضیح متا", type: "textarea", rows: 2, full: true },
];

export default async function AdminServicesPage() {
  const services = await getServices(true);
  return (
    <EntityManager
      title="مدیریت خدمات"
      description="خدمات سایت را اضافه، ویرایش یا حذف کنید. ترتیب نمایش با فیلد ترتیب کنترل میشود."
      endpoint="/api/services"
      fields={fields}
      initialItems={services as unknown as AdminEntity[]}
      previewBase="/services"
    />
  );
}
