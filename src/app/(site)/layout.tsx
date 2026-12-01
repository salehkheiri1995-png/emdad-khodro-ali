import Footer from "@/components/Footer";
import FloatingCall from "@/components/FloatingCall";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { getSettings } from "@/lib/data";
import { localBusinessSchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();

  return (
    <>
      <JsonLd data={localBusinessSchema(settings)} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-amber focus:px-4 focus:py-2 focus:font-bold"
      >
        پرش به محتوا
      </a>
      <Header settings={settings} />
      <main id="main">{children}</main>
      <Footer settings={settings} />
      <FloatingCall phone={settings.phonePrimary} />
    </>
  );
}
