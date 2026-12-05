import type { GalleryPhoto } from "./types";

/**
 * تصاویر پیش‌فرض گالری. اگر آیتمی در دیتابیس ثبت نشده باشد از این فهرست استفاده می‌شود.
 * مدیریت تصاویر از پنل: /admin/gallery
 */
export const fallbackGalleryPhotos: GalleryPhoto[] = Array.from({ length: 17 }, (_, index) => {
  const n = index + 1;
  return {
    id: `gallery-${n}`,
    src: `/images/gallery/gallery-${n}.webp`,
    alt: `تصویر ${n} از عملیات امداد خودرو، خودروبر و یدک‌کش در هشترود`,
    caption: "",
    order: n,
    published: true,
  };
});
