"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ExternalLink, Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import ImageField from "./ImageField";

export type AdminEntity = Record<string, unknown> & { id: string };

export type Field = {
  key: string;
  label: string;
  type?: "text" | "textarea" | "number" | "checkbox" | "list" | "select" | "image";
  placeholder?: string;
  options?: Array<{ value: string; label: string }>;
  rows?: number;
  full?: boolean;
  help?: string;
};

type Props = {
  title: string;
  description: string;
  endpoint: string;
  fields: Field[];
  initialItems: AdminEntity[];
  titleKey?: string;
  subtitleKey?: string;
  previewBase?: string;
};

function defaults(fields: Field[]): Record<string, unknown> {
  return Object.fromEntries(
    fields.map((field) => [
      field.key,
      field.key === "popular"
        ? false
        : field.type === "checkbox"
          ? true
          : field.type === "number"
            ? field.key === "amount"
              ? 0
              : 1
            : "",
    ]),
  );
}

function toForm(item: AdminEntity, fields: Field[]): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const field of fields) {
    const value = item[field.key];
    result[field.key] = field.type === "list" && Array.isArray(value) ? value.join(", ") : value ?? "";
  }
  return result;
}

function toPayload(form: Record<string, unknown>, fields: Field[]) {
  const payload: Record<string, unknown> = {};
  for (const field of fields) {
    const value = form[field.key];
    if (field.type === "list") {
      payload[field.key] = String(value ?? "")
        .split(/[,،]/)
        .map((item) => item.trim())
        .filter(Boolean);
    } else if (field.type === "number") {
      payload[field.key] = Number(value || 0);
    } else if (field.type === "checkbox") {
      payload[field.key] = Boolean(value);
    } else {
      payload[field.key] = String(value ?? "").trim();
    }
  }
  return payload;
}

export default function EntityManager({
  title,
  description,
  endpoint,
  fields,
  initialItems,
  titleKey = "title",
  subtitleKey = "slug",
  previewBase,
}: Props) {
  const [items, setItems] = useState(initialItems);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminEntity | null>(null);
  const [form, setForm] = useState<Record<string, unknown>>(defaults(fields));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const router = useRouter();

  const sorted = useMemo(() => {
    return [...items].sort((a, b) => Number(a.order ?? 0) - Number(b.order ?? 0));
  }, [items]);

  function startCreate() {
    setEditing(null);
    setForm(defaults(fields));
    setError("");
    setNotice("");
    setOpen(true);
  }

  function startEdit(item: AdminEntity) {
    setEditing(item);
    setForm(toForm(item, fields));
    setError("");
    setNotice("");
    setOpen(true);
  }

  async function refreshItems() {
    const response = await fetch(`${endpoint}?all=1`, { cache: "no-store" });
    if (response.ok) setItems((await response.json()) as AdminEntity[]);
    router.refresh();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch(editing ? `${endpoint}/${editing.id}` : endpoint, {
        method: editing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toPayload(form, fields)),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || "ذخیره ناموفق بود.");
      setNotice(editing ? "تغییرات ذخیره شد." : "مورد جدید اضافه شد.");
      setOpen(false);
      await refreshItems();
    } catch (error) {
      setError(error instanceof Error ? error.message : "ذخیره ناموفق بود.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(item: AdminEntity) {
    if (!window.confirm("این مورد حذف شود؟ این عمل قابل بازگشت نیست.")) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`${endpoint}/${item.id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("حذف ناموفق بود.");
      setNotice("مورد حذف شد.");
      await refreshItems();
    } catch (error) {
      setError(error instanceof Error ? error.message : "حذف ناموفق بود.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-ink">{title}</h1>
          <p className="mt-1 text-sm text-ink/65">{description}</p>
        </div>
        <button type="button" onClick={startCreate} className="btn-primary">
          <Plus size={17} />
          افزودن
        </button>
      </div>

      {notice && <p className="mb-4 rounded-xl bg-teal/10 px-4 py-3 text-sm font-semibold text-teal">{notice}</p>}
      {error && <p className="mb-4 rounded-xl bg-danger/10 px-4 py-3 text-sm font-semibold text-danger">{error}</p>}

      {open && (
        <form onSubmit={handleSubmit} className="card mb-6 p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-black text-ink">{editing ? "ویرایش مورد" : "افزودن مورد جدید"}</h2>
            <button type="button" onClick={() => setOpen(false)} className="rounded-lg p-2 text-ink/65 hover:bg-ink/5">
              <X size={18} />
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.key} className={cn(field.full || field.type === "textarea" ? "sm:col-span-2" : "")}>
                <label className="label" htmlFor={`field-${field.key}`}>{field.label}</label>
                {field.type === "textarea" ? (
                  <textarea
                    id={`field-${field.key}`}
                    rows={field.rows ?? 4}
                    value={String(form[field.key] ?? "")}
                    onChange={(event) => setForm({ ...form, [field.key]: event.target.value })}
                    className="input resize-y"
                    placeholder={field.placeholder}
                  />
                ) : field.type === "select" ? (
                  <select
                    id={`field-${field.key}`}
                    value={String(form[field.key] ?? "")}
                    onChange={(event) => setForm({ ...form, [field.key]: event.target.value })}
                    className="input"
                  >
                    {field.options?.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                ) : field.type === "checkbox" ? (
                  <label className="flex items-center gap-3 rounded-xl border border-ink/10 px-4 py-3 text-sm font-semibold text-ink/70">
                    <input
                      id={`field-${field.key}`}
                      type="checkbox"
                      checked={Boolean(form[field.key])}
                      onChange={(event) => setForm({ ...form, [field.key]: event.target.checked })}
                      className="h-4 w-4 accent-amber"
                    />
                    فعال / منتشر شده
                  </label>
                ) : field.type === "image" ? (
                  <ImageField
                    value={String(form[field.key] ?? "")}
                    onChange={(value) => setForm({ ...form, [field.key]: value })}
                  />
                ) : (
                  <input
                    id={`field-${field.key}`}
                    type={field.type === "number" ? "number" : "text"}
                    value={String(form[field.key] ?? "")}
                    onChange={(event) => setForm({ ...form, [field.key]: event.target.value })}
                    className="input"
                    placeholder={field.placeholder}
                  />
                )}
                {field.help && <p className="mt-1 text-[11px] leading-5 text-ink/65">{field.help}</p>}
              </div>
            ))}
          </div>
          <div className="mt-5 flex gap-2">
            <button type="submit" disabled={busy} className="btn-primary disabled:opacity-60">
              {busy ? <Loader2 size={17} className="animate-spin" /> : <Check size={17} />}
              ذخیره
            </button>
            <button type="button" onClick={() => setOpen(false)} className="btn-outline">انصراف</button>
          </div>
        </form>
      )}

      <div className="card overflow-hidden">
        {sorted.length === 0 ? (
          <p className="p-8 text-center text-sm text-ink/65">هنوز موردی ثبت نشده است.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-right text-sm">
              <thead className="bg-mist text-xs text-ink/65">
                <tr>
                  <th className="px-5 py-3 font-bold">عنوان</th>
                  <th className="px-5 py-3 font-bold">شناسه / دسته</th>
                  <th className="px-5 py-3 font-bold">وضعیت</th>
                  <th className="px-5 py-3 font-bold">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/5">
                {sorted.map((item) => (
                  <tr key={item.id} className="hover:bg-mist/50">
                    <td className="max-w-[320px] px-5 py-4">
                      <p className="truncate font-bold text-ink">{String(item[titleKey] ?? item.name ?? item.question ?? item.id)}</p>
                    </td>
                    <td className="px-5 py-4 text-xs text-ink/65" dir="ltr">
                      {String(item[subtitleKey] ?? item.category ?? item.duration ?? "—")}
                    </td>
                    <td className="px-5 py-4">
                      <span className={cn(
                        "inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold",
                        item.published === false ? "bg-ink/5 text-ink/65" : "bg-teal/10 text-teal",
                      )}>
                        {item.published === false ? "پیشنویس" : "منتشر شده"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        {previewBase && typeof item.slug === "string" && item.slug ? (
                          <a
                            href={`${previewBase}/${item.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg p-2 text-ink/60 hover:bg-teal/10 hover:text-teal"
                            aria-label="مشاهده در سایت"
                          >
                            <ExternalLink size={16} />
                          </a>
                        ) : null}
                        <button type="button" onClick={() => startEdit(item)} className="rounded-lg p-2 text-ink/65 hover:bg-amber/15 hover:text-ink" aria-label="ویرایش">
                          <Pencil size={16} />
                        </button>
                        <button type="button" onClick={() => handleDelete(item)} className="rounded-lg p-2 text-danger/70 hover:bg-danger/10 hover:text-danger" aria-label="حذف">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
