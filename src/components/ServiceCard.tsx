import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import IconBadge from "./IconBadge";
import { safeImageSrc } from "@/lib/images";
import type { Service } from "@/lib/types";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="card group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-amber/40 hover:shadow-float"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist">
        <Image
          src={safeImageSrc(service.image, "/images/hero.webp")}
          alt={service.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" aria-hidden="true" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy/5 text-navy transition-colors group-hover:bg-amber group-hover:text-ink">
          <IconBadge name={service.icon} />
        </span>
        <h3 className="text-lg font-extrabold text-ink">{service.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-7 text-ink/70">{service.summary}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-navy group-hover:text-ink">
          مشاهده جزئیات
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
