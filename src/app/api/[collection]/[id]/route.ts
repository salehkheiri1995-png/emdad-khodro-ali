import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { patchItem, removeItem } from "@/lib/data";
import type { CollectionName } from "@/lib/types";

const allowed = new Set<CollectionName>(["services", "posts", "faqs", "areas", "packages", "leads"]);

type Params = { params: Promise<{ collection: string; id: string }> };

export async function PATCH(request: Request, { params }: Params) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  }
  const { collection: raw, id } = await params;
  if (!allowed.has(raw as CollectionName)) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 });
  delete body.id;

  const item = await patchItem(raw as CollectionName, id, body);
  if (!item) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json(item);
}

export async function DELETE(_request: Request, { params }: Params) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  }
  const { collection: raw, id } = await params;
  if (!allowed.has(raw as CollectionName)) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
  const removed = await removeItem(raw as CollectionName, id);
  if (!removed) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
