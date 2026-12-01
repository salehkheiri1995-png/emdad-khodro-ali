import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { promises as fs } from "node:fs";
import { isAdmin } from "@/lib/auth";

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

const MAX_SIZE = 2.5 * 1024 * 1024; // 2.5 MB

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  }

  const formData = await request.formData().catch(() => null);
  const file = formData?.get("file");
  if (!file || typeof file === "string") {
    return NextResponse.json({ error: "فایلی ارسال نشده است." }, { status: 400 });
  }

  const blob = file as Blob;
  const ext = ALLOWED_TYPES[blob.type];
  if (!ext) {
    return NextResponse.json(
      { error: "فرمت تصویر مجاز نیست؛ فقط JPG، PNG، WebP یا GIF." },
      { status: 400 },
    );
  }
  if (blob.size > MAX_SIZE) {
    return NextResponse.json(
      { error: "حجم فایل بیش از حد مجاز است (حداکثر ۲.۵ مگابایت)." },
      { status: 400 },
    );
  }

  const filename = `${Date.now()}-${randomUUID().slice(0, 8)}.${ext}`;
  const dir = path.join(process.cwd(), "data", "uploads");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, filename), Buffer.from(await blob.arrayBuffer()));

  return NextResponse.json({ url: `/api/uploads/${filename}` });
}
