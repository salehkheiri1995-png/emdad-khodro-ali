import Link from "next/link";
import { MessageCircle, PhoneCall } from "lucide-react";
import { displayPhone, telHref, whatsappHref } from "@/lib/utils";

export default function FloatingCall({
  phone,
  whatsapp,
}: {
  phone: string;
  whatsapp?: string;
}) {
  const wa = whatsappHref(whatsapp || phone);

  return (
    <>
      {/* موبایل: نوار ثابت پایین صفحه، بدون تداخل واتساپ و تماس */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-white/95 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-10px_30px_-18px_rgba(11,27,43,0.45)] backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-lg items-center gap-2.5">
          <a
            href={telHref(phone)}
            aria-label={`تماس فوری با امداد خودرو ${displayPhone(phone)}`}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#fbbf24] to-amber px-3 font-black text-ink shadow-md shadow-amber/30"
          >
            <PhoneCall size={19} />
            <span className="text-sm">تماس فوری</span>
            <span className="text-sm" dir="ltr">
              {displayPhone(phone)}
            </span>
          </a>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="تماس از طریق واتساپ"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-teal/30 bg-teal/10 text-teal"
          >
            <MessageCircle size={22} />
          </a>
        </div>
      </div>

      {/* دسکتاپ: پیل شناور برند */}
      <div className="fixed bottom-6 left-6 z-40 hidden flex-col items-start gap-3 lg:flex">
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="تماس از طریق واتساپ"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-teal text-white shadow-float transition-transform hover:scale-105"
        >
          <MessageCircle size={22} />
        </a>
        <a
          href={telHref(phone)}
          aria-label={`تماس فوری با امداد خودرو ${displayPhone(phone)}`}
          className="call-pulse relative z-10 flex items-center gap-2.5 rounded-full bg-gradient-to-b from-[#fbbf24] to-amber px-5 py-3.5 text-ink shadow-float ring-2 ring-white/70 transition-transform hover:scale-[1.03]"
        >
          <PhoneCall size={21} />
          <span className="text-sm font-black">تماس فوری</span>
          <span className="text-sm font-black" dir="ltr">
            {displayPhone(phone)}
          </span>
        </a>
        <Link href="/contact" aria-label="درخواست تماس" className="sr-only">
          درخواست تماس
        </Link>
      </div>
    </>
  );
}
