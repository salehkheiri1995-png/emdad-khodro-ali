import EntityManager, { type AdminEntity, type Field } from "@/components/admin/EntityManager";
import { getCollection } from "@/lib/data";
import type { Package } from "@/lib/types";

export const dynamic = "force-dynamic";

const fields: Field[] = [
  { key: "name", label: "نام پکیج" },
  { key: "price", label: "قیمت (متن نمایشی)", placeholder: "تماس بگیرید" },
  { key: "amount", label: "مبلغ عددی (ریال) برای پرداخت آنلاین", type: "number" },
  { key: "duration", label: "مدت اعتبار", placeholder: "۱۲ ماهه" },
  { key: "features", label: "امکانات (با ویرگول جدا کنید)", type: "list", full: true },
  { key: "popular", label: "پکیج پیشنهادی", type: "checkbox" },
  { key: "published", label: "انتشار", type: "checkbox" },
];

export default async function AdminPackagesPage() {
  const packages = await getCollection<Package>("packages", true);
  return (
    <EntityManager
      title="مدیریت پکیجها"
      description="پکیجهای اشتراک را مدیریت کنید. برای فعالسازی پرداخت، درگاه زرینپال را در محیط سرور تنظیم کنید."
      endpoint="/api/packages"
      fields={fields}
      initialItems={packages as unknown as AdminEntity[]}
      titleKey="name"
      subtitleKey="duration"
    />
  );
}
