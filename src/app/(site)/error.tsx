"use client";

import { RefreshCw, PhoneCall } from "lucide-react";

export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  console.error(error);

  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-mist px-5 py-20">
      <div className="max-w-lg text-center">
        <p className="text-5xl font-black text-danger">خطا</p>
        <h1 className="mt-4 text-2xl font-black text-ink">مشکلی در نمایش این صفحه پیش آمد</h1>
        <p className="mt-3 leading-7 text-ink/70">
          لطفاً دوباره تلاش کنید. اگر مشکل ادامه داشت، با شماره امداد تماس بگیرید.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="btn-primary">
            <RefreshCw size={18} />
            تلاش دوباره
          </button>
          <a href="tel:09147596020" className="btn-outline">
            <PhoneCall size={18} />
            تماس با امداد
          </a>
        </div>
      </div>
    </section>
  );
}
