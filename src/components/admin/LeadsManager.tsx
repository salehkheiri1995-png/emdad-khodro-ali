"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Phone, Trash2, Users } from "lucide-react";
import { cn, displayPhone, formatDate, telHref } from "@/lib/utils";
import type { Lead, LeadStatus } from "@/lib/types";

const statuses: Array<{ value: LeadStatus; label: string; className: string }> = [
  { value: "new", label: "جدید", className: "bg-amber/15 text-amber-700" },
  { value: "contacted", label: "تماس گرفته شد", className: "bg-navy/10 text-navy" },
  { value: "done", label: "انجام شد", className: "bg-teal/10 text-teal" },
];

export default function LeadsManager({ initialLeads }: { initialLeads: Lead[] }) {
  const [leads, setLeads] = useState(initialLeads);
  const [filter, setFilter] = useState<"all" | LeadStatus>("all");
  const [busyId, setBusyId] = useState("");
  const router = useRouter();

  const visible = useMemo(
    () => (filter === "all" ? leads : leads.filter((lead) => lead.status === filter)),
    [filter, leads],
  );

  async function updateStatus(id: string, status: LeadStatus) {
    setBusyId(id);
    const response = await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (response.ok) {
      setLeads((items) => items.map((item) => (item.id === id ? { ...item, status } : item)));
      router.refresh();
    }
    setBusyId("");
  }

  async function remove(id: string) {
    if (!window.confirm("این درخواست حذف شود؟")) return;
    setBusyId(id);
    const response = await fetch(`/api/leads/${id}`, { method: "DELETE" });
    if (response.ok) {
      setLeads((items) => items.filter((item) => item.id !== id));
      router.refresh();
    }
    setBusyId("");
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-ink">درخواستهای تماس</h1>
          <p className="mt-1 text-sm text-ink/65">درخواستهای ثبتشده از فرم سایت را مدیریت کنید.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {[{ value: "all" as const, label: "همه" }, ...statuses].map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setFilter(item.value)}
              className={cn(
                "rounded-lg px-3 py-2 text-xs font-bold",
                filter === item.value ? "bg-ink text-white" : "bg-white text-ink/65 ring-1 ring-ink/10",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="card overflow-hidden">
        {visible.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-ink/5 text-ink/50">
              <Users size={24} />
            </span>
            <p className="text-sm font-bold text-ink">درخواستی در این وضعیت وجود ندارد.</p>
            <p className="mt-1 text-xs text-ink/60">با تغییر فیلتر وضعیت، درخواست‌های دیگر را ببینید.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-right text-sm">
              <thead className="bg-mist text-xs text-ink/65">
                <tr>
                  <th className="px-5 py-3 font-bold">نام</th>
                  <th className="px-5 py-3 font-bold">کد رهگیری</th>
                  <th className="px-5 py-3 font-bold">تماس</th>
                  <th className="px-5 py-3 font-bold">خدمت</th>
                  <th className="px-5 py-3 font-bold">توضیح</th>
                  <th className="px-5 py-3 font-bold">تاریخ</th>
                  <th className="px-5 py-3 font-bold">وضعیت</th>
                  <th className="px-5 py-3 font-bold">حذف</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/5">
                {visible.map((lead) => {
                  const status = statuses.find((item) => item.value === lead.status) ?? statuses[0];
                  return (
                    <tr key={lead.id} className="align-top hover:bg-mist/50">
                      <td className="whitespace-nowrap px-5 py-4 font-bold text-ink">{lead.name}</td>
                      <td className="whitespace-nowrap px-5 py-4 text-xs font-black text-navy" dir="ltr">
                        {lead.code || "—"}
                        {lead.latitude !== undefined && lead.longitude !== undefined && (
                          <a
                            href={`https://maps.google.com/?q=${lead.latitude},${lead.longitude}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 flex items-center gap-1 text-[10px] font-bold text-teal"
                          >
                            <MapPin size={12} />
                            موقعیت
                          </a>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <a href={telHref(lead.phone)} className="inline-flex items-center gap-1.5 text-xs font-bold text-navy" dir="ltr">
                          <Phone size={14} />
                          {displayPhone(lead.phone)}
                        </a>
                      </td>
                      <td className="px-5 py-4 text-xs text-ink/70">{lead.service || "—"}</td>
                      <td className="max-w-[260px] px-5 py-4 text-xs leading-6 text-ink/70">{lead.message}</td>
                      <td className="whitespace-nowrap px-5 py-4 text-xs text-ink/65">{formatDate(lead.createdAt)}</td>
                      <td className="px-5 py-4">
                        <select
                          value={lead.status}
                          disabled={busyId === lead.id}
                          onChange={(event) => updateStatus(lead.id, event.target.value as LeadStatus)}
                          className={cn("rounded-lg border-0 px-2 py-1.5 text-[11px] font-bold", status.className)}
                        >
                          {statuses.map((item) => (
                            <option key={item.value} value={item.value}>{item.label}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-5 py-4">
                        <button type="button" onClick={() => remove(lead.id)} disabled={busyId === lead.id} className="rounded-lg p-2 text-danger/70 hover:bg-danger/10 hover:text-danger">
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
