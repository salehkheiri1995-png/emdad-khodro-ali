import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getCollection, patchItem, removeItem } from "@/lib/data";
import { isSameOrigin, sameOriginError } from "@/lib/http";
import { revalidateSite } from "@/lib/revalidate";
import { leadPatchSchema, schemas } from "@/lib/validation";
import type { CollectionName } from "@/lib/types";

const allowed = new Set<CollectionName>([
  "services",
  "posts",
  "faqs",
  "areas",
  "packages",
  "gallery",
  "leads",
]);

type Params = { params: Promise<{ collection: string; id: string }> };

function pickPresent(
  body: Record<string, unknown>,
  parsed: Record<string, unknown>,
): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const key of Object.keys(body)) {
    if (key === "id") continue;
    if (key in parsed) result[key] = parsed[key];
  }
  return result;
}

export async function PATCH(request: Request, { params }: Params) {
  if (!isSameOrigin(request)) return sameOriginError();
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  }

  const { collection: raw, id } = await params;
  if (!allowed.has(raw as CollectionName)) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
  const collection = raw as CollectionName;

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 });

  const schema =
    collection === "leads"
      ? leadPatchSchema
      : schemas[collection as keyof typeof schemas].partial();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "اطلاعات وارد شده معتبر نیست." },
      { status: 400 },
    );
  }

  const patch = pickPresent(body, parsed.data as Record<string, unknown>);

  if (
    typeof patch.slug === "string" &&
    ["services", "posts", "areas"].includes(collection)
  ) {
    const items = await getCollection<{ id: string; slug: string }>(collection, true);
    if (items.some((item) => item.slug === patch.slug && item.id !== id)) {
      return NextResponse.json(
        { error: "این شناسه URL قبلاً استفاده شده است." },
        { status: 409 },
      );
    }
  }

  const item = await patchItem(collection, id, patch);
  if (!item) return NextResponse.json({ error: "not found" }, { status: 404 });
  if (collection !== "leads") revalidateSite();
  return NextResponse.json(item);
}

export async function DELETE(request: Request, { params }: Params) {
  if (!isSameOrigin(request)) return sameOriginError();
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  }

  const { collection: raw, id } = await params;
  if (!allowed.has(raw as CollectionName)) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
  const removed = await removeItem(raw as CollectionName, id);
  if (!removed) return NextResponse.json({ error: "not found" }, { status: 404 });
  if (raw !== "leads") revalidateSite();
  return NextResponse.json({ ok: true });
}
