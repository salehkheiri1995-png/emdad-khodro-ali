import type { Metadata } from "next";
import Analytics from "@/components/Analytics";
import Footer from "@/components/Footer";
import FloatingCall from "@/components/FloatingCall";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import RegisterServiceWorker from "@/components/RegisterServiceWorker";
import { getAreasSync, getSettingsSync } from "@/lib/data";
import { localBusinessSchema, websiteSchema } from "@/lib/schema";

export const revalidate = 300;

export const metadata: Metadata = {
  alternates: { canonical: "./" },
  robots: { index: true, follow: true },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = getSettingsSync();
  const areas = getAreasSync();

  return (
    <>
      <JsonLd data={localBusinessSchema(settings, areas)} />
      <JsonLd data={websiteSchema(settings)} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-amber focus:px-4 focus:py-2 focus:font-bold"
      >
        پرش به محتوا
      </a>
      <Header settings={settings} />
      <main id="main">{children}</main>
      <Footer settings={settings} />
      <FloatingCall phone={settings.phonePrimary} whatsapp={settings.whatsapp} />
      <Analytics gaId={settings.gaMeasurementId} gtmId={settings.gtmId} />
      <RegisterServiceWorker />
    </>
  );
}
