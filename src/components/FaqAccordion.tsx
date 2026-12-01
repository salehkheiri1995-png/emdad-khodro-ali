"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Faq } from "@/lib/types";

export default function FaqAccordion({ items }: { items: Faq[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className={cn("card overflow-hidden", isOpen && "border-amber/40")}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center gap-4 px-5 py-4 text-right sm:px-6"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy/5 text-xs font-black text-navy">
                {index + 1}
              </span>
              <span className="flex-1 text-sm font-bold text-ink sm:text-base">{item.question}</span>
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber/15 text-navy transition-transform",
                  isOpen && "rotate-45",
                )}
              >
                <Plus size={18} />
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pr-16 text-sm leading-7 text-ink/65 sm:px-6 sm:pr-16">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
