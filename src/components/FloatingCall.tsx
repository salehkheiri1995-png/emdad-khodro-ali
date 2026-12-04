import Link from "next/link";
import { MessageCircle, PhoneCall } from "lucide-react";
import { telHref, whatsappHref } from "@/lib/utils";

export default function FloatingCall({
  phone,
  whatsapp,
}: {
  phone: string;
  whatsapp?: string;
}) {
  return (
    <div className="fixed bottom-5 left-4 z-40 flex flex-col gap-3 sm:left-6">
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
        aria-label="تماس فوری"
        className="call-pulse relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-amber text-ink shadow-float transition-transform hover:scale-105"
      >
        <PhoneCall size={24} />
      </a>
      <Link href="/contact" aria-label="درخواست تماس" className="sr-only">
        درخواست تماس
      </Link>
    </div>
  );
}
