import Image from "next/image";
import { galleryPhotos } from "@/lib/gallery";
import { cn } from "@/lib/utils";

export default function PhotoGallery({
  limit,
  className,
}: {
  limit?: number;
  className?: string;
}) {
  const photos = typeof limit === "number" ? galleryPhotos.slice(0, limit) : galleryPhotos;

  return (
    <div className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4", className)}>
      {photos.map((photo, index) => (
        <figure
          key={photo.src}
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
            امداد خودرو هشترود
          </span>
          <span className="sr-only">{index + 1}</span>
        </figure>
      ))}
    </div>
  );
}
