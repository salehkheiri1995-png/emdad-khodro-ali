export type GalleryPhoto = {
  src: string;
  alt: string;
};

/**
 * تصاویر واقعی ارسال‌شده از سوی مدیریت مجموعه.
 * برای افزودن یا جابه‌جایی عکس‌ها کافی است همین فهرست را ویرایش کنید.
 */
export const galleryPhotos: GalleryPhoto[] = Array.from({ length: 17 }, (_, index) => {
  const n = index + 1;
  return {
    src: `/images/gallery/gallery-${n}.webp`,
    alt: `تصویر ${n} از عملیات امداد خودرو، خودروبر و یدک‌کش در هشترود`,
  };
});
