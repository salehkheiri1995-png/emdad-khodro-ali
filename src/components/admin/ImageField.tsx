"use client";

import { useState } from "react";
import { Loader2, Upload } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ImageField({
  value,
  onChange,
  help,
}: {
  value: string;
  onChange: (value: string) => void;
  help?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const response = await fetch("/api/upload", { method: "POST", body: fd });
      const data = (await response.json().catch(() => ({}))) as { error?: string; url?: string };
      if (!response.ok) throw new Error(data.error || "بارگذاری ناموفق بود.");
      onChange(data.url ?? "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "بارگذاری ناموفق بود.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-ink/10 bg-mist",
            value ? "" : "flex items-center justify-center",
          )}
        >
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="text-[10px] text-ink/50">بدون تصویر</span>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label className="btn-outline cursor-pointer text-xs">
            {uploading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
            {uploading ? "در حال بارگذاری..." : "بارگذاری تصویر"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFile}
              disabled={uploading}
            />
          </label>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="text-right text-xs font-semibold text-danger hover:underline"
            >
              حذف تصویر
            </button>
          )}
        </div>
      </div>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="input"
        placeholder="/api/uploads/example.webp"
        dir="ltr"
      />
      {help && <p className="mt-1 text-[11px] leading-5 text-ink/65">{help}</p>}
      {error && <p className="text-[11px] font-semibold text-danger">{error}</p>}
    </div>
  );
}
