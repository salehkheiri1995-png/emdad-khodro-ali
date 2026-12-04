# امداد خودرو هشترود — وب‌سایت فول‌استک Next.js

سایت اختصاصی و سئومحور برای **امداد خودرو هشترود** (خودروبر، یدک‌کش و مکانیک سیار هشترود) با فرانت‌اند RTL، API، پنل مدیریت اختصاصی و آمادگی درگاه پرداخت.

---

## امکانات

- طراحی راست‌چین (RTL) و ریسپانسیو با Tailwind CSS
- صفحات: خانه، خدمات، جزئیات خدمت، مناطق تحت پوشش، وبلاگ، درباره ما، تماس، پکیج‌ها، حریم خصوصی و قوانین
- سئو: متادیتای داینامیک، Canonical، Open Graph، `sitemap.xml`، `robots.txt`، `rss.xml` و JSON-LD (`AutoRepair` / `Service` / `FAQPage` / `Article` / `Breadcrumb`)
- پنل مدیریت: داشبورد، مدیریت درخواست‌ها، خدمات، مقالات، سوالات متداول، مناطق، پکیج‌ها و تنظیمات سایت
- فرم درخواست تماس با اعتبارسنجی، honeypot، محدودیت نرخ و ذخیره در دیتابیس
- اطلاع‌رسانی فوری لید از طریق **تلگرام / ایمیل (Resend) / Webhook**
- دیتابیس **SQLite داخلی Node.js** (`node:sqlite`) با WAL، بدون وابستگی بومی و بدون نیاز به کامپایل
- آپلود تصویر با `sharp`: بررسی واقعی فرمت، چرخش خودکار، تغییر اندازه و تبدیل به WebP
- ورود امن با scrypt، کوکی HttpOnly و امضای HMAC؛ در production بدون `AUTH_SECRET` و رمز، برنامه بالا نمی‌آید
- هدرهای امنیتی کامل (CSP، HSTS، `X-Frame-Options`، `nosniff`، `Referrer-Policy` و…)
- محدودیت نرخ پایدار روی SQLite (بین ری‌استارت‌ها و چند worker روی یک هاست)
- کش ISR برای صفحات عمومی + باطل‌سازی خودکار کش پس از هر ویرایش در پنل
- بکاپ دیتابیس از خط فرمان (`npm run db:backup`) و از پنل مدیریت
- تست با Vitest و CI آماده (typecheck + lint + test + build)

---

## پیش‌نیازها

- **Node.js 22.13 یا بالاتر** (برای `node:sqlite`). نسخه پیشنهادی: Node 22 LTS یا 24.
- npm 10 یا بالاتر.

> پروژه دیگر از `better-sqlite3` استفاده نمی‌کند؛ بنابراین نیازی به Visual Studio C++ Build Tools، Python یا کامپایل native روی ویندوز/لینوکس نیست.

---

## اجرای محلی

```bash
npm install
cp .env.example .env.local
npm run dev
```

- سایت: `http://localhost:3000`
- پنل ادمین: `http://localhost:3000/admin`

### ساخت رمز ادمین

در `.env.local` یکی از دو روش زیر را انتخاب کنید:

```bash
# روش پیشنهادی: هش scrypt
npm run auth:hash -- "یک-رمز-قوی-حداقل-۸-کاراکتری"
# خروجی را در ADMIN_PASSWORD_HASH قرار دهید
```

یا برای محیط توسعه:

```env
ADMIN_PASSWORD=یک-رمز-قوی
```

در `NODE_ENV=production` هیچ رمز پیش‌فرضی وجود ندارد و بدون `ADMIN_PASSWORD_HASH` یا `ADMIN_PASSWORD` ورود ممکن نیست.

---

## متغیرهای محیطی

| متغیر | الزامی | توضیح |
|---|---|---|
| `AUTH_SECRET` | بله (production) | حداقل ۳۲ کاراکتر تصادفی برای امضای کوکی |
| `ADMIN_PASSWORD_HASH` | یکی از دو رمز | خروجی `npm run auth:hash` (پیشنهادی) |
| `ADMIN_PASSWORD` | یکی از دو رمز | رمز خام؛ فقط اگر هش ندارید |
| `NEXT_PUBLIC_SITE_URL` | بله | دامنه نهایی با `https`؛ در زمان build هم لازم است |
| `DB_PATH` | خیر | مسیر فایل SQLite؛ پیش‌فرض `./data/app.db` |
| `UPLOAD_DIR` | خیر | مسیر ذخیره تصاویر؛ پیش‌فرض `./data/uploads` |
| `TELEGRAM_BOT_TOKEN` | خیر | توکن ربات تلگرام برای اطلاع‌رسانی لید |
| `TELEGRAM_CHAT_ID` | خیر | چت/کانال دریافت لید |
| `RESEND_API_KEY` | خیر | کلید Resend برای ایمیل |
| `LEAD_NOTIFICATION_EMAIL` | خیر | ایمیل دریافت لید |
| `LEAD_FROM_EMAIL` | خیر | فرستنده ایمیل (پیش‌فرض `onboarding@resend.dev`) |
| `LEAD_WEBHOOK_URL` | خیر | Webhook دلخواه برای لید |
| `ZARINPAL_MERCHANT_ID` | خیر | فعال‌سازی درگاه زرین‌پال |
| `ZARINPAL_CALLBACK_URL` | خیر | آدرس بازگشت پرداخت |

برای بررسی صحت محیط production:

```bash
npm run check:env
```

---

## دیتابیس و فایل‌ها

- دیتابیس SQLite در مسیر `DB_PATH` (پیش‌فرض `data/app.db`) ساخته می‌شود.
- در اولین اجرا، محتوای `data/db.json` به‌صورت خودکار داخل SQLite ریخته می‌شود (`seed`).
- `data/db.json` فقط «داده اولیه» است؛ ویرایش‌های پنل داخل فایل SQLite ذخیره می‌شوند.
- هر دو مسیر `data/app.db` و `data/uploads` در `.gitignore` هستند و **باید روی volume پایدار** قرار بگیرند.
- فایل‌های `app.db-wal` و `app.db-shm` بخشی از SQLite هستند؛ هنگام بکاپ دستی، کل پوشه را کپی نکنید، از اسکریپت بکاپ استفاده کنید.

### بکاپ

```bash
npm run db:backup
# یا مسیر دلخواه:
BACKUP_PATH=./backups/before-deploy.db npm run db:backup
```

بکاپ آنلاین و سازگار با WAL است. از پنل مدیریت هم دکمه دریافت بکاپ وجود دارد.

---

## آپلود تصاویر

- آپلود فقط با ورود به پنل امکان‌پذیر است.
- فایل خام حداکثر ۶ مگابایت؛ فرمت‌های مجاز: JPG، PNG، WebP، AVIF، GIF.
- سرور فایل را با `sharp` بازخوانی می‌کند، به حداکثر ۲۴۰۰ پیکسل کوچک می‌کند و به WebP تبدیل می‌کند.
- فایل نهایی در `UPLOAD_DIR` ذخیره و از مسیر `/api/uploads/<file>` سرو می‌شود.
- مسیر قدیمی `/api/upload/<file>` برای سازگاری به مسیر جدید ۳۰۸ می‌شود.

---

## استقرار

### سرور شخصی / VPS (پیشنهادی برای SQLite)

```bash
npm ci
npm run build
npm run check:env      # با متغیرهای production
npm run start:prod
```

> راهنمای گام‌به‌گام استقرار روی VPS (Nginx + PM2 + HTTPS + نکات `.env`) در [`deploy/README.md`](deploy/README.md) قرار دارد. اسکریپت آماده اجرا با PM2: `deploy/start-pm2.sh`.

- پورت پیش‌فرض ۳۰۰۰ است.
- `DB_PATH` و `UPLOAD_DIR` را روی یک volume پایدار تنظیم کنید.
- برای دامنه و SSL از Nginx یا Caddy به‌عنوان Reverse Proxy استفاده کنید.
- برای آپلود تا ۶ مگابایت، `client_max_body_size` در Nginx را مثلاً روی `8m` بگذارید.
- فقط پورت ۸۰ و ۴۴۳ عمومی باشند؛ پورت ۳۰۰۰ نباید مستقیم در دسترس باشد.

پروژه با `output: "standalone"` build می‌شود. `npm run start:prod` به‌صورت خودکار env را بررسی می‌کند، فایل‌های `public` و `.next/static` را داخل پوشه standalone کپی می‌کند و سرور را اجرا می‌کند. اجرای مستقیم:

```bash
node .next/standalone/server.js
```

> از `next start` همراه با `output: "standalone"` استفاده نکنید؛ Next هشدار می‌دهد. `npm run start:prod` مسیر درست را انجام می‌دهد.

### Vercel

Vercel برای این پروژه **پیشنهاد نمی‌شود**، چون فایل‌سیستم آن پایدار نیست و SQLite/آپلود محلی از بین می‌رود. اگر Vercel لازم است، ابتدا دیتابیس را به Postgres (مثلاً Neon/Supabase) و آپلود را به S3/R2 منتقل کنید.

---

## اسکریپت‌ها

| دستور | کار |
|---|---|
| `npm run dev` | اجرای محیط توسعه |
| `npm run build` | build تولیدی |
| `npm run start:prod` | بررسی env و اجرای production |
| `npm run check:env` | اعتبارسنجی متغیرهای الزامی production |
| `npm run typecheck` | بررسی TypeScript |
| `npm run lint` | اجرای ESLint |
| `npm run test` | اجرای تست‌های Vitest |
| `npm run check` | typecheck + lint + test |
| `npm run db:backup` | بکاپ آنلاین SQLite |
| `npm run db:normalize` | یکسان‌سازی «هشترود» و فیلدهای seed در `data/db.json` |
| `npm run auth:hash -- "رمز"` | ساخت هش scrypt برای ادمین |
| `npm run assets` | بازتولید آیکون‌ها و تصویر OG |

---

## نکات امنیتی

- `AUTH_SECRET` را تصادفی و حداقل ۳۲ کاراکتری نگه دارید.
- رمز ادمین را فقط به‌صورت هش (`ADMIN_PASSWORD_HASH`) ذخیره کنید.
- پنل ادمین را در لایه Nginx با محدودیت IP یا Basic Auth هم محافظت کنید (اختیاری اما توصیه‌شده).
- بکاپ را خارج از سرور نگه دارید و دوره‌ای restore را تست کنید.
- `data/app.db` و `data/uploads` را در گیت کامیت نکنید.
- در production بدون env معتبر، برنامه به‌صورت fail-closed بالا نمی‌آید.

---

## سئو — چک‌لیست پس از انتشار

1. `NEXT_PUBLIC_SITE_URL` را روی دامنه واقعی با `https` تنظیم کنید.
2. سایت را در [Google Search Console](https://search.google.com/search-console) ثبت و `sitemap.xml` را ارسال کنید.
3. پروفایل کسب‌وکار Google (Google Business Profile) بسازید و نام، تلفن، آدرس و ساعات کاری را با سایت یکسان نگه دارید.
4. برای هر منطقه صفحه اختصاصی (`/areas/...`) با محتوای یکتا نگه دارید.
5. محتوای وبلاگ را ادامه دهید: هر مقاله یک مشکل واقعی راننده + راه‌حل + دعوت به تماس.
6. سرعت را با PageSpeed Insights و تصاویر WebP/AVIF بررسی کنید.
7. لینک داخلی بین خدمات، مناطق و مقالات را حفظ کنید.
8. `gaMeasurementId` یا `gtmId` را در تنظیمات پنل وارد کنید تا رویدادهای `call_click`، `whatsapp_click`، `direction_click` و `generate_lead` ثبت شوند.

---

## پرداخت زرین‌پال

- `ZARINPAL_MERCHANT_ID` را تنظیم کنید.
- API: `POST /api/payments/create` با بدنه `{ amount, description, packageId }`.
- اگر `packageId` ارسال شود، مبلغ از دیتابیس خوانده می‌شود و مبلغ کلاینت نادیده گرفته می‌شود.
- بازگشت: `/api/payments/verify` — وضعیت در جدول `payments` به `paid` یا `failed` تغییر می‌کند.
- مبلغ را مطابق واحد مورد توافق زرین‌پال (ریال) ارسال و پیش از انتشار با تراکنش آزمایشی بررسی کنید.
- برای اتصال دکمه خرید پکیج‌ها، فیلد `amount` هر پکیج را در پنل پر کنید.

---

## ساختار پروژه

```
data/db.json              داده اولیه (seed) خدمات، مقالات، تنظیمات و…
data/app.db               دیتابیس SQLite (در گیت نیست)
data/uploads/             تصاویر آپلودشده (در گیت نیست)
src/app/                  صفحات، API Routes و پنل مدیریت
src/components/           کامپوننت‌های سایت و پنل
src/lib/                  دیتابیس، احراز هویت، سئو، اعتبارسنجی و اطلاع‌رسانی
scripts/                  بکاپ، هش رمز، نرمال‌سازی seed و ساخت asset
docs/                     گزارش بررسی و نقشه راه
```

---

## عیب‌یابی

- **خطای `AUTH_SECRET is missing`:** در production مقدار `AUTH_SECRET` (حداقل ۳۲ کاراکتر) را تنظیم کنید.
- **خطای `node:sqlite`:** Node را به ۲۲.۱۳ یا بالاتر ارتقا دهید.
- **خطای دسترسی به دیتابیس:** مطمئن شوید `DB_PATH` و `UPLOAD_DIR` قابل نوشتن هستند و روی volume پایدار قرار دارند.
- **لید ثبت می‌شود ولی اطلاع‌رسانی نمی‌آید:** حداقل یکی از `TELEGRAM_*`، `RESEND_*` یا `LEAD_WEBHOOK_URL` را تنظیم کنید؛ خطاهای ارسال در لاگ سرور با `[lead-notify]` دیده می‌شوند.
- **تغییرات پنل فوری دیده نمی‌شود:** کش ISR هر ۵ دقیقه یا بلافاصله پس از ذخیره در پنل باطل می‌شود؛ اگر CDN دارید، کش آن را هم پاک کنید.
