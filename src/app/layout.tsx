import type { Metadata, Viewport } from "next";
import "./globals.css";
import { estedad, vazirmatn } from "@/lib/fonts";
import { getSettings } from "@/lib/data";
import { siteUrl } from "@/lib/utils";

export const viewport: Viewport = {
  themeColor: "#0B1B2B",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    metadataBase: new URL(siteUrl()),
    applicationName: settings.businessName,
    title: {
      default: settings.seoTitle,
      template: `%s | ${settings.businessName}`,
    },
    description: settings.seoDescription,
    keywords: [
      "امداد خودرو هشترود",
      "امداد افشین",
      "امداد خودرو افشین هشترود",
      "خودروبر هشترود",
      "یدک کش هشترود",
      "مکانیک سیار هشترود",
      "باتری به باتری هشترود",
      "پنچرگیری هشترود",
      "امداد خودرو مراغه",
      "امداد خودرو میانه",
      "امداد خودرو چارایماق",
      "خودروبر مراغه",
      "حمل خودرو تبریز",
      "آزادراه پیامبر اعظم امداد خودرو",
    ],
    authors: [{ name: settings.manager || settings.businessName }],
    creator: settings.businessName,
    publisher: settings.businessName,
    category: "خودرو و امداد جاده‌ای",
    openGraph: {
      type: "website",
      locale: "fa_IR",
      url: "./",
      siteName: settings.businessName,
      title: settings.seoTitle,
      description: settings.seoDescription,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: settings.businessName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: settings.seoTitle,
      description: settings.seoDescription,
      images: ["/og.png"],
    },
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      ],
      apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    },
    robots: { index: true, follow: true },
    verification: settings.googleSiteVerification
      ? { google: settings.googleSiteVerification }
      : undefined,
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} ${estedad.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
