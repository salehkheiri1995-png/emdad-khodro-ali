# وضعیت تکمیل آپدیت — ۱۴ آذر ۱۴۰۵

این سند خلاصه‌ای است از کارهایی که در به‌روزرسانی نیمه‌کاره انجام شد و موارد باقی‌مانده که به محتوا/دسترسی کارفرما وابسته‌اند.

---

## کارهای انجام‌شده در این آپدیت

### داده و زیرساخت

- انتقال دیتابیس از JSON به **SQLite** با WAL، تراکنش و بکاپ آنلاین.
- حذف `better-sqlite3` و استفاده از **`node:sqlite` داخلی Node.js**؛ نصب دیگر به Visual Studio C++ Build Tools / کامپایل native روی ویندوز نیاز ندارد.
- مسیرهای `DB_PATH` و `UPLOAD_DIR` قابل تنظیم و مناسب volume پایدار.
- اسکریپت بکاپ (`npm run db:backup`) و endpoint بکاپ در پنل ادمین.
- seed خودکار از `data/db.json` فقط در اولین اجرا؛ خطاهای خواندن دیتابیس دیگر باعث بازنویسی داده نمی‌شوند.

### امنیت

- هدرهای امنیتی: CSP، HSTS، `X-Frame-Options`، `nosniff`، `Referrer-Policy`، `Permissions-Policy` و `Cross-Origin-*` در `next.config.ts`.
- احراز هویت fail-closed در production؛ حذف رمز پیش‌فرض از مسیر production.
- هش رمز با **scrypt** و اسکریپت `npm run auth:hash`.
- کوکی `__Host-` + HttpOnly + SameSite در production.
- Rate limit پایدار روی SQLite (login، لید، آپلود، پرداخت).
- بررسی Same-Origin برای درخواست‌های تغییردهنده.
- آپلود امن با `sharp`: تشخیص واقعی فرمت، re-encode به WebP، محدودیت ابعاد و حجم.
- اعتبارسنجی Zod برای همه مجموعه‌ها و تنظیمات، جلوگیری از slug تکراری.
- ریدایرکت ۳۰۸ برای مسیر قدیمی `/api/upload/<file>` به `/api/uploads/<file>`.

### اطلاع‌رسانی و عملیات

- اطلاع‌رسانی لید با تلگرام / Resend / Webhook؛ شکست اطلاع‌رسانی لید را از بین نمی‌برد.
- `scripts/check-env.mjs` و `npm run start:prod` برای جلوگیری از اجرای production با env ناقص.
- CI شامل typecheck + lint + test + build + check:env.
- تست‌های واحد و تست end-to-end زمان اجرا.

### سرعت و سئو

- صفحات عمومی از `force-dynamic` به **ISR با revalidate = 300** منتقل شدند.
- باطل‌سازی خودکار کش پس از هر ویرایش ادمین (`revalidatePath`).
- `generateStaticParams` برای صفحات خدمت، مقاله و منطقه.
- کش بلندمدت برای `/images` و `/fonts`؛ `output: "standalone"` برای استقرار.
- اسکیمای `AutoRepair` / `Service` / `FAQPage` / `Article` / `Breadcrumb` با `geo`، `sameAs`، `areaServed` و `hasMap`.
- یکسان‌سازی «هشترود»، فیلدهای NAP، canonical هر صفحه، `sitemap`/`robots`/`rss` و OG.
- حذف `htmlLimitedBots` سراسری و اصلاح تکراری بودن کلیدواژه‌ها.

### مستندات

- `README.md` کامل بازنویسی شد: نصب، env، دیتابیس، بکاپ، آپلود، استقرار VPS، امنیت، سئو و عیب‌یابی.
- `npm audit` بدون آسیب‌پذیری (override روی postcss).

---

## موارد باقی‌مانده (خارج از کد یا نیازمند دسترسی کارفرما)

این موارد در گزارش `docs/AUDIT-AND-3-MONTH-PLAN.md` آمده‌اند و بدون دسترسی/محتوا قابل تکمیل نیستند:

1. تأیید و تکمیل **Google Business Profile** و claim بلد/بهترینو.
2. یکسان‌سازی NAP در ۱۵+ منبع خارجی.
3. تأمین عکس‌های واقعی، لوگوی باکیفیت، قیمت/بازه خدمات و مجوزها.
4. نوشتن ۶ صفحه خدمات و ۶ صفحه منطقه با محتوای ۷۰۰–۱۲۰۰ کلمه‌ای یکتا (ساختار صفحات آماده است).
5. تکمیل ۸–۱۰ مقاله جدید و نظرات واقعی مشتریان.
6. تنظیم GA4/GTM/GSC و تأیید دامنه در Search Console.
7. انتقال دیتابیس به Postgres و آپلود به S3/R2 **فقط در صورت انتخاب Vercel**؛ برای VPS همین SQLite کافی و پایدار است.
8. تست restore بکاپ روی محیط staging و مانیتورینگ uptime (Sentry/هشدار).

---

## دستورهای تأیید وضعیت

```bash
npm ci
npm run check        # typecheck + lint + test
npm run build        # production build
npm run check:env    # با env واقعی production
```

> هشدار `ExperimentalWarning` مربوط به `node:sqlite` است و روی Node 22.13+ / 24 فقط یک هشدار است، نه خطا. برای حذف کامل آن در آینده می‌توان به Node نسخه‌ای که `node:sqlite` را stable اعلام کند ارتقا داد.
