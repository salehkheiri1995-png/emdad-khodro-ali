import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { promises as fs } from "node:fs";
import sharp from "sharp";
import { isAdmin } from "@/lib/auth";
import { getUploadDir } from "@/lib/db";
import { isSameOrigin, sameOriginError } from "@/lib/http";
import { clientKey, rateLimit } from "@/lib/rate-limit";

const MAX_SIZE = 6 * 1024 * 1024; // 6 MB input
const MAX_DIMENSION = 2400;
const ALLOWED_FORMATS = new Set(["jpeg", "png", "webp", "avif", "gif"]);

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return sameOriginError();
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  }

  const limit = rateLimit(clientKey(request, "upload"), 30, 60 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "تعداد بارگذاری بیش از حد مجاز است؛ کمی بعد دوباره تلاش کنید." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const formData = await request.formData().catch(() => null);
  const file = formData?.get("file");
  if (!file || typeof file === "string") {
    return NextResponse.json({ error: "فایلی ارسال نشده است." }, { status: 400 });
  }

  const blob = file as Blob;
  if (blob.size > MAX_SIZE) {
    return NextResponse.json(
      { error: "حجم فایل بیش از حد مجاز است (حداکثر ۶ مگابایت)." },
      { status: 400 },
    );
  }

  const buffer = Buffer.from(await blob.arrayBuffer());

  try {
    const image = sharp(buffer, { failOn: "error", animated: false });
    const metadata = await image.metadata();
    if (!metadata.format || !ALLOWED_FORMATS.has(metadata.format)) {
      return NextResponse.json(
        { error: "فرمت تصویر مجاز نیست؛ فقط JPG، PNG، WebP، AVIF یا GIF." },
        { status: 400 },
      );
    }

    const filename = `${Date.now()}-${randomUUID().slice(0, 8)}.webp`;
    const dir = getUploadDir();
    await fs.mkdir(dir, { recursive: true });

    const output = await image
      .rotate()
      .resize({
        width: MAX_DIMENSION,
        height: MAX_DIMENSION,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 82, effort: 4 })
      .toBuffer({ resolveWithObject: true });

    await fs.writeFile(path.join(dir, filename), output.data);

    return NextResponse.json({
      url: `/api/uploads/${filename}`,
      width: output.info.width,
      height: output.info.height,
      size: output.info.size,
    });
  } catch (error) {
    console.error("[upload]", error);
    return NextResponse.json({ error: "فایل تصویری معتبر نیست." }, { status: 400 });
  }
}
