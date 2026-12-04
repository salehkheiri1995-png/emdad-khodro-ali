"use client";

import Script from "next/script";
import { useEffect } from "react";

type Gtag = (...args: unknown[]) => void;

export default function Analytics({ gaId, gtmId }: { gaId?: string; gtmId?: string }) {
  useEffect(() => {
    const handler = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      if (!gtag) return;

      if (href.startsWith("tel:")) {
        gtag("event", "call_click", {
          phone: href.replace("tel:", ""),
          page_location: window.location.href,
        });
      } else if (href.includes("wa.me/")) {
        gtag("event", "whatsapp_click", { link: href, page_location: window.location.href });
      } else if (href.includes("google.com/maps") || href.includes("maps.app.goo.gl")) {
        gtag("event", "direction_click", { link: href, page_location: window.location.href });
      }
    };

    document.addEventListener("click", handler, { capture: true });
    return () => document.removeEventListener("click", handler, { capture: true });
  }, []);

  if (!gaId && !gtmId) return null;

  return (
    <>
      {gtmId ? (
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      ) : null}

      {gaId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}
    </>
  );
}
