import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import IconBadge from "./IconBadge";
import type { Service } from "@/lib/types";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex flex-col items-center rounded-2xl border-2 border-amber/30 bg-white p-6 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-amber hover:bg-cream hover:shadow-float"
    >
      <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-b from-[#fbbf24] to-amber text-ink shadow-lg shadow-amber/25 transition-transform duration-300 group-hover:scale-105">
        <IconBadge name={service.icon} size={30} />
      </span>
      <h3 className="text-lg font-extrabold text-ink">{service.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-7 text-ink/65">{service.summary}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-amber transition-colors group-hover:text-ink">
        مشاهده جزئیات
        <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
      </span>
    </Link>
  );
}
