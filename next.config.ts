import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://static.cloudflareinsights.com" +
    (isDev ? " 'unsafe-eval'" : ""),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://cloudflareinsights.com" +
    (isDev ? " ws: wss:" : ""),
  "frame-src 'self' https://www.google.com https://maps.google.com",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
].join("; ");

const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  // Disable the legacy Flash/PDF cross-domain policy lookup (IE/Edge legacy).
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  // The old XSS auditor is removed from modern browsers and its heuristic mode
  // can introduce new XSS vectors; "0" is the OWASP-recommended value.
  { key: "X-XSS-Protection", value: "0" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "Origin-Agent-Cluster", value: "?1" },
  { key: "Content-Security-Policy", value: csp },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const wordpressRedirects = [
  { source: "/خدمات-ما", destination: "/services", permanent: true },
  { source: "/درباره-ما", destination: "/about", permanent: true },
  { source: "/تماس-با-ما", destination: "/contact", permanent: true },
  { source: "/وبلاگ", destination: "/blog", permanent: true },
  { source: "/service/خودروبر-کفی-هشت-رود", destination: "/services/flatbed-tow", permanent: true },
  { source: "/service/یدک-کش-شبانه-روزی", destination: "/services/tow-truck", permanent: true },
  { source: "/service/مکانیک-سیار-هشت-رود", destination: "/services/mobile-mechanic", permanent: true },
  { source: "/service/باتری-به-باتری-سیار", destination: "/services/battery-jump", permanent: true },
  { source: "/service/پنچرگیری-سیار", destination: "/services/tire-change", permanent: true },
  { source: "/service/حمل-خودرو-بین-شهری", destination: "/services/intercity-transport", permanent: true },
  {
    source: "/نکات-ایمنی-رانندگی-در-جاده-های-کوهستان",
    destination: "/blog/mountain-road-safety",
    permanent: true,
  },
  {
    source: "/نکات-ایمنی-رانندگی-در-جاده-های-کوهستان-2",
    destination: "/blog/mountain-road-safety",
    permanent: true,
  },
  {
    source: "/نکات-ایمنی-رانندگی-در-جاده-های-کوهستان-3",
    destination: "/blog/mountain-road-safety",
    permanent: true,
  },
  {
    source: "/چه-زمانی-به-امداد-خودرو-شبانه-روزی-نیاز",
    destination: "/blog/when-you-need-roadside-help",
    permanent: true,
  },
  {
    source: "/راهنمای-انتخاب-خودروبر-کفی",
    destination: "/blog/choosing-flatbed-tow",
    permanent: true,
  },
  {
    source: "/مکانیک-سیار-چه-خرابی-هایی-را-در-محل-برطرف",
    destination: "/blog/what-mobile-mechanic-fixes",
    permanent: true,
  },
  { source: "/category/:path*", destination: "/blog", permanent: true },
  { source: "/author/:path*", destination: "/about", permanent: true },
  { source: "/service-category/:path*", destination: "/services", permanent: true },
  { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },
  { source: "/wp-login.php", destination: "/admin/login", permanent: true },
  { source: "/wp-admin/:path*", destination: "/admin", permanent: true },
  { source: "/feed", destination: "/rss.xml", permanent: true },
  { source: "/feed/", destination: "/rss.xml", permanent: true },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  output: "standalone",
  experimental: {
    // Inline the compiled Tailwind CSS into the rendered HTML so the
    // stylesheet no longer blocks the first paint (App Router).
    inlineCss: true,
  },
  // Trailing slashes are normalised in middleware so legacy WordPress URLs
  // reach their new destination in a single redirect.
  skipTrailingSlashRedirect: true,
  serverExternalPackages: ["sharp"],
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 365,
    deviceSizes: [360, 420, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      { protocol: "https", hostname: "emdadkhodroali.ir" },
      { protocol: "https", hostname: "www.emdadkhodroali.ir" },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/admin/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    return wordpressRedirects;
  },
};

export default nextConfig;
