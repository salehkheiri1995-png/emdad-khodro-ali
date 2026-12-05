# فعال‌سازی HTTPS و گواهی SSL

وضعیت فعلی: سایت روی IP و با HTTP سرو می‌شود و پنل ادمین از دامنهٔ موقت
`https://62-60-194-43.sslip.io` با گواهی معتبر Let's Encrypt در دسترس است.

برای فعال‌سازی HTTPS روی دامنهٔ اصلی، این مراحل را روی سرور انجام دهید:

## ۱. آماده‌سازی DNS
رکورد `A` دامنه را به IP سرور تغییر دهید:

```
emdadkhodroali.ir        A    62.60.194.43
www.emdadkhodroali.ir    A    62.60.194.43
```

بررسی:
```bash
dig +short emdadkhodroali.ir
```

## ۲. تنظیم Nginx برای دامنه
در `deploy/nginx.conf` مقدار `server_name` را به دامنه‌ها تغییر دهید و یک بلاک ۸۰
برای چالش ACME نگه دارید:

```nginx
server {
    listen 80;
    server_name emdadkhodroali.ir www.emdadkhodroali.ir;

    location /.well-known/acme-challenge/ { root /var/www/certbot; }
    location / { return 301 https://$host$request_uri; }
}
```

## ۳. دریافت گواهی
```bash
apt-get update && apt-get install -y certbot python3-certbot-nginx
mkdir -p /var/www/certbot
certbot --nginx -d emdadkhodroali.ir -d www.emdadkhodroali.ir
```

گواهی به‌صورت خودکار تمدید می‌شود (`certbot renew --dry-run` را تست کنید).

## ۴. به‌روزرسانی آدرس سایت
در `/var/www/emdad-khodro-ali/.env`:

```
NEXT_PUBLIC_SITE_URL=https://emdadkhodroali.ir
```

سپس:
```bash
cd /var/www/emdad-khodro-ali
npm run build
pm2 restart emdad-khodro-ali --update-env
```

## ۵. بررسی نهایی
- `https://emdadkhodroali.ir` بدون هشدار باز شود
- `http://` به `https://` ریدایرکت شود
- canonical و sitemap با `https` تولید شوند
- پنل `https://emdadkhodroali.ir/admin` باز شود

> تا زمانی که DNS دامنه به این سرور منتقل نشود، گواهی برای دامنه صادر نمی‌شود.
> در این فاصله می‌توانید نسخهٔ HTTPS سایت را روی
> `https://62-60-194-43.sslip.io` هم فعال کنید (همان روش، با `server_name 62-60-194-43.sslip.io`).
