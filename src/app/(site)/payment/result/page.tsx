import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, PhoneCall, XCircle } from "lucide-react";
import { getSettings } from "@/lib/data";
import { telHref } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "نتیجه پرداخت",
  robots: { index: false, follow: false },
};

type Props = {
  searchParams: Promise<{ status?: string; ref?: string }>;
};

export default async function PaymentResultPage({ searchParams }: Props) {
  const { status, ref } = await searchParams;
  const settings = await getSettings();
  const success = status === "success";

  return (
    <section className="section">
      <div className="container-x max-w-xl">
        <div className="card p-8 text-center">
          {success ? (
            <CheckCircle2 size={56} className="mx-auto text-teal" />
          ) : (
            <XCircle size={56} className="mx-auto text-danger" />
          )}
          <h1 className="mt-5 text-2xl font-black text-ink">
            {success ? "پرداخت با موفقیت انجام شد" : "پرداخت انجام نشد"}
          </h1>
          <p className="mt-3 text-sm leading-7 text-ink/70">
            {success
              ? "پرداخت شما تأیید شد. برای هماهنگی خدمات با شماره امداد تماس بگیرید."
              : status === "cancelled"
                ? "پرداخت توسط شما لغو شد یا درگاه تأیید نکرد. در صورت نیاز دوباره تلاش کنید."
                : status === "not-configured"
                  ? "درگاه پرداخت هنوز فعال نشده است. برای هماهنگی با شماره امداد تماس بگیرید."
                  : "تراکنش تأیید نشد. اگر مبلغی کسر شده باشد، طبق رویه بانکی بازگردانده می‌شود."}
          </p>
          {success && ref ? (
            <p className="mt-4 rounded-xl bg-mist px-4 py-3 text-xs text-ink/70" dir="ltr">
              شماره پیگیری: {ref}
            </p>
          ) : null}
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={telHref(settings.phonePrimary)} className="btn-primary">
              <PhoneCall size={17} />
              تماس با امداد
            </a>
            <Link href="/contact" className="btn-outline">
              ثبت درخواست
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
