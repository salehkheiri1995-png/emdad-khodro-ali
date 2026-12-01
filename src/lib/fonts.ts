import localFont from "next/font/local";

export const vazirmatn = localFont({
  src: [
    {
      path: "../../public/fonts/Vazirmatn-Variable.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-vazirmatn",
  display: "swap",
  fallback: ["Segoe UI", "Tahoma", "Arial", "sans-serif"],
  preload: true,
});
