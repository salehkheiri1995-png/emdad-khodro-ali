import Link from "next/link";
import { Home, PhoneCall, Search } from "lucide-react";
import { getSettings } from "@/lib/data";
import { displayPhone, telHref } from "@/lib/utils";

export default async function NotFound() {
  const settings = await getSettings();

  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-mist px-5 py-20">
      <div className="max-w-lg text-center">
        <p className="text-7xl font-black text-amber">۴۰۴</p>
        <h1 className="mt-4 text-2xl font-black text-ink">صفحه مورد نظر پیدا نشد</h1>
        <p className="mt-3 leading-7 text-ink/70">
          ممکن است آدرس تغییر کرده باشد. از صفحه اصلی، خدمات ما یا مناطق تحت پوشش شروع کنید.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            <Home size={18} />
            صفحه اصلی
          </Link>
          <Link href="/services" className="btn-outline">
            <Search size={18} />
            خدمات ما
          </Link>
          <a href={telHref(settings.phonePrimary)} className="btn-outline" dir="ltr">
            <PhoneCall size={18} />
            {displayPhone(settings.phonePrimary)}
          </a>
        </div>
      </div>
    </section>
  );
}
