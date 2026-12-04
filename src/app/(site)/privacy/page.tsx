import type { Metadata } from "next";
import Link from "next/link";
import { getSettings } from "@/lib/data";
import { displayPhone, telHref } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "حریم خصوصی و حفاظت از اطلاعات",
  description:
    "سیاست حریم خصوصی امداد خودرو علی: نحوه جمع‌آوری، استفاده و حفاظت از اطلاعات تماس و درخواست‌های کاربران.",
  alternates: { canonical: "/privacy" },
};

export default async function PrivacyPage() {
  const settings = await getSettings();

  return (
    <section className="section">
      <div className="container-x max-w-3xl">
        <nav className="mb-6 flex items-center gap-2 text-xs text-ink/60" aria-label="مسیر صفحه">
          <Link href="/" className="hover:text-navy">خانه</Link>
          <span>/</span>
          <span className="text-ink/80">حریم خصوصی</span>
        </nav>
        <h1 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">حریم خصوصی</h1>
        <p className="mt-4 text-sm leading-8 text-ink/65">
          این صفحه توضیح می‌دهد {settings.businessName} چه اطلاعاتی را از کاربران دریافت می‌کند،
          چگونه از آن استفاده می‌کند و چه اقداماتی برای حفاظت از آن انجام می‌دهد.
        </p>

        <div className="mt-8 space-y-7 text-sm leading-8 text-ink/70">
          <section>
            <h2 className="text-lg font-black text-ink">چه اطلاعاتی جمع‌آوری می‌شود؟</h2>
            <p className="mt-2">
              در فرم درخواست امداد، نام، شماره تماس، نوع خدمت و توضیح خرابی را دریافت می‌کنیم.
              این اطلاعات فقط برای تماس، هماهنگی اعزام و پیگیری درخواست استفاده می‌شود.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-ink">استفاده از اطلاعات</h2>
            <p className="mt-2">
              اطلاعات تماس برای پاسخ به درخواست شما، هماهنگی امدادگر و اطلاع‌رسانی وضعیت درخواست
              استفاده می‌شود. اطلاعات شما بدون رضایت برای اهداف تبلیغاتی به شخص ثالث فروخته یا
              واگذار نمی‌شود.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-ink">نگهداری و امنیت</h2>
            <p className="mt-2">
              اطلاعات درخواست‌ها در سامانه مدیریت سایت نگهداری می‌شود و دسترسی به آن محدود به
              مدیران مجاز است. برای حفاظت از اطلاعات، از انتقال امن، محدودیت دسترسی و پشتیبان‌گیری
              دوره‌ای استفاده می‌شود.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-ink">خدمات شخص ثالث</h2>
            <p className="mt-2">
              برای تحلیل بازدید و بهبود سایت ممکن است از ابزارهای آماری مانند Google Analytics
              استفاده شود. این ابزارها اطلاعات فنی مرورگر را به‌صورت Aggregate ثبت می‌کنند.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-ink">حق حذف اطلاعات</h2>
            <p className="mt-2">
              اگر می‌خواهید اطلاعات درخواست شما حذف شود، با شماره{" "}
              <a href={telHref(settings.phonePrimary)} className="font-bold text-navy" dir="ltr">
                {displayPhone(settings.phonePrimary)}
              </a>{" "}
              تماس بگیرید یا به {settings.email || "ایمیل سایت"} پیام دهید.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-ink">به‌روزرسانی این سیاست</h2>
            <p className="mt-2">
              این سیاست ممکن است با تغییر خدمات یا الزامات قانونی به‌روزرسانی شود. تاریخ آخرین
              بازبینی: {new Date().toLocaleDateString("fa-IR")}.
            </p>
          </section>
        </div>

        <div className="mt-9 rounded-2xl bg-mist p-6">
          <p className="text-sm leading-7 text-ink/70">
            سوالی درباره حریم خصوصی دارید؟{" "}
            <Link href="/contact" className="font-bold text-navy underline underline-offset-4">
              با ما تماس بگیرید
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
