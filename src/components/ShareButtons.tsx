"use client";

import { useEffect, useState } from "react";
import { Check, Copy, MessageCircle, Send, Share2 } from "lucide-react";

export default function ShareButtons({ title }: { title: string }) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setUrl(window.location.href);
  }, []);

  const text = encodeURIComponent(`${title} ${url}`);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url || window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be unavailable on insecure origins.
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink/75">
        <Share2 size={14} />
        اشتراک‌گذاری:
      </span>
      <a
        href={`https://wa.me/?text=${text}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="اشتراک در واتساپ"
        className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal/10 text-teal hover:bg-teal/20"
      >
        <MessageCircle size={16} />
      </a>
      <a
        href={`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="اشتراک در تلگرام"
        className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy/10 text-navy hover:bg-navy/20"
      >
        <Send size={16} />
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label="کپی لینک مقاله"
        className="flex h-9 items-center gap-1.5 rounded-lg bg-ink/5 px-3 text-xs font-bold text-ink/65 hover:bg-ink/10"
      >
        {copied ? <Check size={15} className="text-teal" /> : <Copy size={15} />}
        {copied ? "کپی شد" : "کپی لینک"}
      </button>
    </div>
  );
}
