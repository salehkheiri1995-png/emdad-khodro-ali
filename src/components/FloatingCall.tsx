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
  return (
    <div className="fixed bottom-4 left-4 z-40 flex flex-col items-start gap-3 sm:bottom-6 sm:left-6">
      <a
        href={whatsappHref(whatsapp || phone)}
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
        className="call-pulse relative z-10 flex items-center gap-2.5 rounded-full bg-amber px-5 py-3.5 text-ink shadow-float ring-2 ring-white/70 transition-transform hover:scale-[1.03]"
      >
        <PhoneCall size={21} />
        <span className="text-sm font-black">تماس فوری</span>
        <span className="hidden text-sm font-black sm:inline" dir="ltr">
          {displayPhone(phone)}
        </span>
      </a>
      <Link href="/contact" aria-label="درخواست تماس" className="sr-only">
        درخواست تماس
      </Link>
    </div>
  );
}
