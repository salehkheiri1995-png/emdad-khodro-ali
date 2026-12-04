# استقرار روی VPS — Ubuntu + Nginx + PM2 + HTTPS

این راهنما همان روشی است که سایت با آن روی VPS بالا آمده است. فایل‌های کنار این راهنما:

- `deploy/start-pm2.sh` — اسکریپت استارت production برای PM2
- `deploy/nginx.conf` — نمونه کانفیگ Nginx (HTTP + HTTPS)

> ⚠️ فایل `.env` و رمزها هرگز نباید در گیت commit شوند. فقط `.env.example` را به‌روز نگه دارید.

---

## ۱) پیش‌نیازها

- Ubuntu 22.04 یا 24.04
- Node.js **22.13 یا بالاتر** (برای `node:sqlite`)
- Nginx
- PM2
- Certbot (برای HTTPS)

```bash
apt update
apt install -y nginx certbot

# Node.js 22 از NodeSource
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt install -y nodejs

npm install -g pm2
```

---

## ۲) گرفتن کد و نصب وابستگی‌ها

```bash
mkdir -p /var/www
cd /var/www
git clone https://github.com/salehkheiri1995-png/emdad-khodro-ali.git emdad-khodro-ali
cd emdad-khodro-ali
npm ci
```

---

## ۳) ساخت فایل `.env`

```bash
cp .env.example .env
chmod 600 .env
```

حداقل مقادیر لازم:

```env
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://emdadkhodroali.ir

AUTH_SECRET=<خروجی openssl rand -hex 32>
ADMIN_PASSWORD_HASH=<خروجی npm run auth:hash -- "یک-رمز-قوی">

DB_PATH=/var/www/emdad-khodro-ali/data/app.db
UPLOAD_DIR=/var/www/emdad-khodro-ali/data/uploads
PORT=3000
HOSTNAME=127.0.0.1
```

ساخت هش رمز ادمین:

```bash
npm run auth:hash -- "یک-رمز-قوی-حداقل-۸-کاراکتری"
```

### نکته مهم درباره علامت `$` در هش scrypt

هش خروجی به شکل `scrypt$salt$hash` است. اگر `.env` را در shell با `source` بخوانید، bash علامت‌های `$` را به‌عنوان متغیر تفسیر می‌کند و هش خراب می‌شود. همچنین `dotenv-expand` در Next.js هم همین کار را می‌کند.

- در فایل `.env` بهتر است `$` را به صورت `\$` بنویسید:
  ```env
  ADMIN_PASSWORD_HASH=scrypt\$salt\$hash
  ```
- اسکریپت `deploy/start-pm2.sh` این مورد را به‌صورت خودکار برای کپی `.env` داخل standalone اصلاح می‌کند و هش را از محیط shell خارج نگه می‌دارد. بنابراین اگر از این اسکریپت استفاده می‌کنید، همان خروجی خام `npm run auth:hash` هم قابل استفاده است.

> اگر بعد از استقرار، ورود پنل با پیام «رمز عبور اشتباه است» رد شد، اولین چیزی که باید بررسی شود همین escaping علامت `$` است.

---

## ۴) Build تولیدی

```bash
npm run build
```

`NEXT_PUBLIC_SITE_URL` در زمان build داخل خروجی قرار می‌گیرد؛ اگر دامنه یا آدرس سایت عوض شد، باید دوباره build کنید.

---

## ۵) اجرا با PM2

```bash
chmod +x deploy/start-pm2.sh
pm2 start deploy/start-pm2.sh --name emdad-khodro-ali
pm2 save
pm2 startup systemd -u root --hp /root
```

بررسی وضعیت و لاگ:

```bash
pm2 ls
pm2 logs emdad-khodro-ali
```

اسکریپت استارت این کارها را انجام می‌دهد:

1. فایل `.env` را برای بارگذاری امن توسط Next آماده می‌کند (escape کردن `$` در هش).
2. فایل‌های `public` و `.next/static` را داخل پوشه standalone کپی می‌کند.
3. سرور standalone را روی `127.0.0.1:3000` اجرا می‌کند.

> پورت ۳۰۰۰ فقط روی localhost باز است و از بیرون فقط Nginx (پورت ۸۰/۴۴۳) در دسترس است.

---

## ۶) تنظیم Nginx

```bash
cp deploy/nginx.conf /etc/nginx/sites-available/emdad-khodro-ali
ln -sf /etc/nginx/sites-available/emdad-khodro-ali /etc/nginx/sites-enabled/emdad-khodro-ali
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
```

در فایل کانفیگ، `server_name` و مسیر گواهی SSL را مطابق دامنه/IP خودتان تغییر دهید.

---

## ۷) HTTPS با Let's Encrypt

### حالت دامنه‌دار (پیشنهادی)

بعد از اینکه رکورد DNS دامنه به IP سرور اشاره کرد:

```bash
certbot --nginx -d emdadkhodroali.ir -d www.emdadkhodroali.ir
```

### حالت موقت با IP (بدون دامنه)

اگر دامنه هنوز در اختیار شما نیست و می‌خواهید سایت با IP بالا بیاید، می‌توانید از `sslip.io` استفاده کنید که یک دامنه رایگان وابسته به IP است:

```bash
certbot certonly --webroot -w /var/www/html -d 62-60-194-43.sslip.io
```

سپس بلوک ۴۴۳ در `deploy/nginx.conf` را فعال کنید. چون کوکی پنل ادمین در حالت production با `Secure` صادر می‌شود، ورود به پنل فقط از طریق HTTPS کار می‌کند؛ بنابراین مسیر `/admin` روی HTTP را به HTTPS ریدایرکت کنید.

تمدید خودکار گواهی با تایمر `certbot.timer` انجام می‌شود:

```bash
systemctl list-timers | grep certbot
```

---

## ۸) به‌روزرسانی سایت

```bash
cd /var/www/emdad-khodro-ali
git pull
npm ci
npm run build
pm2 restart emdad-khodro-ali --update-env
```

اگر دامنه/آدرس سایت عوض شده، قبل از build مقدار `NEXT_PUBLIC_SITE_URL` را در `.env` به‌روز کنید.

---

## ۹) بکاپ

```bash
npm run db:backup
# یا مسیر دلخواه:
BACKUP_PATH=/var/backups/emdad-$(date +%F).db npm run db:backup
```

مسیرهای `data/app.db` و `data/uploads` باید روی فضای پایدار سرور باشند و دوره‌ای بکاپ گرفته شوند.

---

## ۱۰) عیب‌یابی سریع

| مشکل | بررسی |
|---|---|
| سایت بالا نمی‌آید | `pm2 logs emdad-khodro-ali` و `systemctl status nginx` |
| خطای 502 از Nginx | آیا پروسه روی `127.0.0.1:3000` در حال اجراست؟ `ss -tlnp \| grep 3000` |
| ورود ادمین رد می‌شود | escaping علامت `$` در `ADMIN_PASSWORD_HASH` |
| کوکی ادمین ذخیره نمی‌شود | باید از HTTPS استفاده کنید (کوکی `Secure` است) |
| تغییرات پنل دیده نمی‌شود | کش ISR؛ صفحه را رفرش کنید یا از پنل ذخیره کنید |
