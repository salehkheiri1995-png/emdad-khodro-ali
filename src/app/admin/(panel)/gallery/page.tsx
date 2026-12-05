import EntityManager, { type AdminEntity, type Field } from "@/components/admin/EntityManager";
import { getGallery } from "@/lib/data";

export const dynamic = "force-dynamic";

const fields: Field[] = [
  {
    key: "src",
    label: "تصویر",
    type: "image",
    full: true,
    help: "تصویر را بارگذاری کنید یا آدرس آن را وارد کنید. فرمت پیشنهادی: WebP یا JPG.",
  },
  {
    key: "alt",
    label: "متن جایگزین تصویر (برای سئو)",
    placeholder: "خودروبر کفی در جاده هشترود",
    help: "توضیح کوتاه و دقیق از تصویر؛ برای گوگل و کاربران نابینا استفاده می‌شود.",
  },
  {
    key: "caption",
    label: "توضیح نمایشی (اختیاری)",
    placeholder: "حمل خودرو در آزادراه پیامبر اعظم",
  },
  { key: "order", label: "ترتیب نمایش", type: "number" },
  { key: "published", label: "انتشار", type: "checkbox" },
];

export default async function AdminGalleryPage() {
  const photos = await getGallery(true);

  return (
    <EntityManager
      title="گالری تصاویر"
      description="تصاویر واقعی امداد، خودروبر و تجهیزات را اضافه یا حذف کنید. این تصاویر در صفحه گالری و صفحه اصلی نمایش داده می‌شوند."
      endpoint="/api/gallery"
      titleKey="alt"
      subtitleKey="src"
      imageKey="src"
      fields={fields}
      initialItems={photos as unknown as AdminEntity[]}
    />
  );
}
