import type { Metadata } from "next";
import Link from "next/link";
import { getSettings } from "@/lib/data";
import { displayPhone, telHref } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "قوانین و شرایط استفاده از خدمات",
  description:
    "شرایط استفاده از خدمات امداد خودرو علی: هماهنگی اعزام، هزینه‌ها، محدوده خدمات، ایمنی و لغو درخواست.",
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  const settings = await getSettings();

  return (
    <section className="section">
      <div className="container-x max-w-3xl">
        <nav className="mb-6 flex items-center gap-2 text-xs text-ink/60" aria-label="مسیر صفحه">
          <Link href="/" className="hover:text-navy">خانه</Link>
          <span>/</span>
          <span className="text-ink/80">قوانین و شرایط</span>
        </nav>
        <h1 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">قوانین و شرایط</h1>
        <p className="mt-4 text-sm leading-8 text-ink/65">
          استفاده از خدمات {settings.businessName} به معنای پذیرش شرایط زیر است. این شرایط برای
          شفافیت هزینه، زمان اعزام و مسئولیت‌ها تنظیم شده است.
        </p>

        <div className="mt-8 space-y-7 text-sm leading-8 text-ink/70">
          <section>
            <h2 className="text-lg font-black text-ink">۱. درخواست و هماهنگی</h2>
            <p className="mt-2">
              درخواست امداد از طریق تماس تلفنی، واتساپ یا فرم سایت ثبت می‌شود. اعزام پس از
              تأیید موقعیت، نوع خرابی و شرایط مسیر انجام می‌شود. زمان اعلام‌شده تقریبی است و به
              ترافیک، مسیر، آب‌وهوا و نوع خدمت بستگی دارد.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-ink">۲. هزینه‌ها</h2>
            <p className="mt-2">
              هزینه بر اساس نوع خدمت، مسافت، زمان درخواست، شرایط خودرو و قطعات مصرفی محاسبه
              می‌شود. هزینه تقریبی پیش از اعزام و مبلغ نهایی پیش از شروع کار اعلام می‌شود. مبالغ
              پرداختی برای خدمات انجام‌شده قابل بازگشت نیست، مگر در مواردی که خدمات ارائه نشده باشد.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-ink">۳. محدوده خدمات</h2>
            <p className="mt-2">
              پوشش اصلی شامل هشترود، قره‌آغاج، نظرکهریزی، تیکمه‌داش، بستان‌آباد و آزادراه
              پیامبر اعظم است. برای مسیرهای خارج از این محدوده، هماهنگی و هزینه حمل جداگانه
              انجام می‌شود.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-ink">۴. ایمنی و مسئولیت</h2>
            <p className="mt-2">
              راننده موظف است خودرو را در محل امن متوقف کند، علائم هشدار را قرار دهد و از
              تردد در مسیر پرخطر خودداری کند. تصمیم درباره تعمیر در محل یا حمل خودرو بر اساس
              ایمنی و نظر کارشناس امداد گرفته می‌شود.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-ink">۵. لغو درخواست</h2>
            <p className="mt-2">
              در صورت لغو پس از حرکت امدادگر، ممکن است هزینه ایاب و ذهاب یا زمان صرف‌شده
              محاسبه شود. برای جلوگیری از هزینه اضافی، لغو را در سریع‌ترین زمان ممکن اعلام کنید.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-ink">۶. پرداخت آنلاین</h2>
            <p className="mt-2">
              در صورت فعال بودن پرداخت آنلاین، تراکنش‌ها از طریق درگاه بانکی مجاز انجام می‌شود.
              نتیجه پرداخت پس از تأیید درگاه نمایش داده می‌شود. برای پیگیری تراکنش، شماره
              پیگیری را نگه دارید.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-ink">۷. تماس و پیگیری</h2>
            <p className="mt-2">
              برای هر پرسش یا پیگیری با شماره{" "}
              <a href={telHref(settings.phonePrimary)} className="font-bold text-navy" dir="ltr">
                {displayPhone(settings.phonePrimary)}
              </a>{" "}
              تماس بگیرید. آخرین بازبینی این شرایط: {new Date().toLocaleDateString("fa-IR")}.
            </p>
          </section>
        </div>

        <div className="mt-9 rounded-2xl bg-mist p-6">
          <p className="text-sm leading-7 text-ink/70">
            برای ثبت درخواست امداد به{" "}
            <Link href="/contact" className="font-bold text-navy underline underline-offset-4">
              صفحه تماس
            </Link>{" "}
            بروید یا با شماره امداد تماس بگیرید.
          </p>
        </div>
      </div>
    </section>
  );
}
