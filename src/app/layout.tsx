import type { Metadata, Viewport } from "next";
import "./globals.css";
import { vazirmatn } from "@/lib/fonts";
import { getSettings } from "@/lib/data";
import { siteUrl } from "@/lib/utils";

export const viewport: Viewport = {
  themeColor: "#0B1B2B",
  colorScheme: "light",
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    metadataBase: new URL(siteUrl()),
    title: {
      default: settings.seoTitle,
      template: `%s | ${settings.businessName}`,
    },
    description: settings.seoDescription,
    keywords: [
      "امداد خودرو هشت رود",
      "خودروبر هشت رود",
      "یدک کش هشت رود",
      "مکانیک سیار هشت رود",
      "باتری به باتری هشت رود",
      "پنچرگیری هشت رود",
      "حمل خودرو تبریز",
      "آزادراه پیامبر اعظم امداد خودرو",
    ],
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "fa_IR",
      url: siteUrl(),
      siteName: settings.businessName,
      title: settings.seoTitle,
      description: settings.seoDescription,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: settings.businessName }],
    },
    twitter: {
      card: "summary_large_image",
      title: settings.seoTitle,
      description: settings.seoDescription,
      images: ["/og.png"],
    },
    icons: {
      icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
      apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    },
    robots: { index: true, follow: true },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
