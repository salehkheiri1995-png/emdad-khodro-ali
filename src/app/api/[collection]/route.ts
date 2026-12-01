import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { isAdmin } from "@/lib/auth";
import { getDb, insertItem } from "@/lib/data";
import type { CollectionName } from "@/lib/types";

const allowed = new Set<CollectionName>(["services", "posts", "faqs", "areas", "packages", "leads"]);

type Params = { params: Promise<{ collection: string }> };

function normalize(collection: CollectionName, body: Record<string, unknown>) {
  const text = (key: string, fallback = "") => String(body[key] ?? fallback).trim();
  const list = (key: string) => {
    const value = body[key];
    if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
    return String(value ?? "").split(",").map((item) => item.trim()).filter(Boolean);
  };

  switch (collection) {
    case "services":
      return {
        title: text("title"),
        slug: text("slug"),
        summary: text("summary"),
        details: text("details"),
        bullets: list("bullets"),
        icon: text("icon", "truck"),
        image: text("image"),
        order: Number(body.order ?? 99),
        published: body.published !== false,
        seoTitle: text("seoTitle"),
        seoDescription: text("seoDescription"),
      };
    case "posts":
      return {
        title: text("title"),
        slug: text("slug"),
        excerpt: text("excerpt"),
        content: text("content"),
        category: text("category", "امداد خودرو"),
        date: text("date", new Date().toISOString().slice(0, 10)),
        published: body.published !== false,
      };
    case "faqs":
      return {
        question: text("question"),
        answer: text("answer"),
        order: Number(body.order ?? 99),
        published: body.published !== false,
      };
    case "areas":
      return {
        name: text("name"),
        slug: text("slug"),
        description: text("description"),
        published: body.published !== false,
      };
    case "packages":
      return {
        name: text("name"),
        price: text("price", "تماس بگیرید"),
        duration: text("duration"),
        features: list("features"),
        popular: body.popular === true,
        published: body.published !== false,
      };
    case "leads":
      return {
        name: text("name"),
        phone: text("phone"),
        service: text("service"),
        message: text("message"),
        status: text("status", "new"),
        createdAt: new Date().toISOString(),
      };
    default:
      return {};
  }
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

  const entity = { id: randomUUID(), ...normalize(collection, body) };
  await insertItem(collection, entity);
  return NextResponse.json(entity, { status: 201 });
}
