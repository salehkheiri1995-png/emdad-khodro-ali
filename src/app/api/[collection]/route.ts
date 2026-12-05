import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { isAdmin } from "@/lib/auth";
import { getCollection, getDb, insertItem } from "@/lib/data";
import { isSameOrigin, sameOriginError } from "@/lib/http";
import { revalidateSite } from "@/lib/revalidate";
import { schemas } from "@/lib/validation";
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

type Params = { params: Promise<{ collection: string }> };

const slugCollections = new Set<CollectionName>(["services", "posts", "areas"]);

async function slugConflict(
  collection: CollectionName,
  slug: string,
  currentId?: string,
): Promise<boolean> {
  if (!slugCollections.has(collection)) return false;
  const items = await getCollection<{ id: string; slug: string }>(collection, true);
  return items.some((item) => item.slug === slug && item.id !== currentId);
}

export async function GET(request: Request, { params }: Params) {
  const { collection: raw } = await params;
  if (!allowed.has(raw as CollectionName)) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
  const collection = raw as CollectionName;
  const url = new URL(request.url);
  const includeAll = url.searchParams.get("all") === "1";

  if (collection === "leads") {
    if (!(await isAdmin())) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
    return NextResponse.json((await getDb()).leads);
  }

  if (includeAll) {
    if (!(await isAdmin())) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
    return NextResponse.json((await getDb())[collection]);
  }

  const items = (await getDb())[collection] as unknown as Array<{ published?: boolean }>;
  return NextResponse.json(items.filter((item) => item.published !== false));
}

export async function POST(request: Request, { params }: Params) {
  if (!isSameOrigin(request)) return sameOriginError();

  const { collection: raw } = await params;
  if (!allowed.has(raw as CollectionName)) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  }

  const collection = raw as CollectionName;
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 });

  const parsed = schemas[collection as keyof typeof schemas].safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "اطلاعات وارد شده معتبر نیست." },
      { status: 400 },
    );
  }

  const value = parsed.data as Record<string, unknown>;
  const slug = typeof value.slug === "string" ? value.slug : "";
  if (slug && (await slugConflict(collection, slug))) {
    return NextResponse.json(
      { error: "این شناسه URL قبلاً استفاده شده است." },
      { status: 409 },
    );
  }

  const base = {
    id: randomUUID(),
    ...value,
    updatedAt: new Date().toISOString(),
  };

  if (collection === "leads") {
    Object.assign(base, {
      status: "new",
      createdAt: new Date().toISOString(),
    });
  }

  const entity = await insertItem(collection, base as { id: string });
  if (collection !== "leads") revalidateSite();
  return NextResponse.json(entity, { status: 201 });
}
