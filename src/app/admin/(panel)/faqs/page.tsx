import EntityManager, { type AdminEntity, type Field } from "@/components/admin/EntityManager";
import { getCollection } from "@/lib/data";
import type { Faq } from "@/lib/types";

export const dynamic = "force-dynamic";

const fields: Field[] = [
  { key: "question", label: "سوال", full: true },
  { key: "answer", label: "پاسخ", type: "textarea", rows: 4, full: true },
  { key: "order", label: "ترتیب نمایش", type: "number" },
  { key: "published", label: "انتشار", type: "checkbox" },
];

export default async function AdminFaqsPage() {
  const faqs = await getCollection<Faq>("faqs", true);
  return (
    <EntityManager
      title="سوالات متداول"
      description="سوالات متداول در صفحه اصلی و ساختار FAQ Schema استفاده میشوند."
      endpoint="/api/faqs"
      fields={fields}
      initialItems={faqs as unknown as AdminEntity[]}
      titleKey="question"
      subtitleKey="order"
    />
  );
}
