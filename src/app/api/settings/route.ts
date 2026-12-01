import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getSettings, updateSettings } from "@/lib/data";
import type { Settings } from "@/lib/types";

const allowedKeys: Array<keyof Settings> = [
  "businessName",
  "tagline",
  "description",
  "manager",
  "phonePrimary",
  "phones",
  "whatsapp",
  "address",
  "hours",
  "mapUrl",
  "email",
  "logo",
  "heroImage",
  "heroTitle",
  "heroText",
  "seoTitle",
  "seoDescription",
];

export async function GET() {
  return NextResponse.json(await getSettings());
}

export async function PUT(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  }
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) {
    return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 });
  }

  const patch: Partial<Settings> = {};
  for (const key of allowedKeys) {
    if (!(key in body)) continue;
    if (key === "phones") {
      const value = Array.isArray(body[key]) ? body[key] : String(body[key] ?? "").split(/[,،]/);
      patch.phones = value.map((item) => String(item).trim()).filter(Boolean).slice(0, 6);
    } else {
      (patch[key] as unknown) = String(body[key] ?? "").trim().slice(0, 2000);
    }
  }

  return NextResponse.json(await updateSettings(patch));
}
