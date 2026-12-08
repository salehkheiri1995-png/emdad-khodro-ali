import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import IconBadge from "./IconBadge";
import type { Service } from "@/lib/types";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex flex-col items-center overflow-hidden rounded-2xl border-2 border-amber/25 bg-white p-6 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-amber hover:shadow-float"
    >
      <span
        className="pointer-events-none absolute -left-10 -top-10 h-24 w-24 rounded-full bg-amber/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />
      <span
        className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-amber/25 bg-white text-amber-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      >
        <ArrowLeft size={15} />
      </span>
      <span className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-b from-[#fbbf24] to-amber text-ink shadow-lg shadow-amber/25 ring-4 ring-amber/10 transition-all duration-300 group-hover:scale-105 group-hover:ring-amber/25">
        <IconBadge name={service.icon} size={30} />
      </span>
      <h3 className="relative text-lg font-extrabold text-ink">{service.title}</h3>
      <p className="relative mt-2 flex-1 text-sm leading-7 text-ink/65">{service.summary}</p>
      <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 transition-colors group-hover:text-ink">
        مشاهده جزئیات
        <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
      </span>
    </Link>
  );
}
