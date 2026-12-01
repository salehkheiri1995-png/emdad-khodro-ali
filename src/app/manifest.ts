import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "امداد خودرو علی | خودروبر و مکانیک سیار هشت رود",
    short_name: "امداد علی",
    description:
      "امداد خودرو شبانه‌روزی، خودروبر، یدک‌کش و مکانیک سیار در هشت رود و مسیرهای اطراف.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F7FA",
    theme_color: "#0B1B2B",
    lang: "fa",
    dir: "rtl",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
