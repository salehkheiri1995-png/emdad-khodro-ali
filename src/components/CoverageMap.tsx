import { MapPin } from "lucide-react";

export default function CoverageMap({
  latitude,
  longitude,
  label = "هشترود و مسیرهای اطراف",
}: {
  latitude?: string | number;
  longitude?: string | number;
  label?: string;
}) {
  const lat = Number(latitude);
  const lng = Number(longitude);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat === 0 || lng === 0) return null;

  const src = `https://maps.google.com/maps?q=${lat},${lng}&z=9&hl=fa&output=embed`;

  return (
    <div className="overflow-hidden rounded-3xl border-2 border-amber/30 bg-white shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-5 py-4">
        <span className="inline-flex items-center gap-2 text-sm font-black text-ink">
          <MapPin size={17} className="text-amber-700" />
          محدوده خدمات‌رسانی — {label}
        </span>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-bold text-royal hover:underline"
        >
          مشاهده در گوگل مپ
        </a>
      </div>
      <iframe
        src={src}
        title={`نقشه محدوده خدمات امداد خودرو در ${label}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-[340px] w-full border-0 sm:h-[420px]"
        allowFullScreen
      />
    </div>
  );
}
