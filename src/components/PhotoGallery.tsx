import Image from "next/image";
import { fallbackGalleryPhotos } from "@/lib/gallery";
import { cn } from "@/lib/utils";
import type { GalleryPhoto } from "@/lib/types";

export default function PhotoGallery({
  photos,
  limit,
  className,
}: {
  photos?: GalleryPhoto[];
  limit?: number;
  className?: string;
}) {
  const source = photos && photos.length > 0 ? photos : fallbackGalleryPhotos;
  const list = typeof limit === "number" ? source.slice(0, limit) : source;

  return (
    <div className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4", className)}>
      {list.map((photo) => (
        <figure
          key={photo.id}
          className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-amber/25 bg-mist shadow-card"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            loading="lazy"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden="true"
          />
          <span className="pointer-events-none absolute bottom-2 right-2 rounded-lg bg-white/90 px-2 py-1 text-[10px] font-black text-ink opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
            {photo.caption || "امداد خودرو هشترود"}
          </span>
        </figure>
      ))}
    </div>
  );
}
