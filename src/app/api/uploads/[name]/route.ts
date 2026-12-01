import { NextResponse } from "next/server";
import path from "node:path";
import { promises as fs } from "node:fs";

const CONTENT_TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

type Params = { params: Promise<{ name: string }> };

export async function GET(_request: Request, { params }: Params) {
  const { name } = await params;
  const safe = name.replace(/[^a-zA-Z0-9._-]/g, "");
  if (!safe || safe !== name || safe.includes("..")) {
    return new NextResponse("Bad Request", { status: 400 });
  }

  const filePath = path.join(process.cwd(), "data", "uploads", safe);
  try {
    const buf = await fs.readFile(filePath);
    const type = CONTENT_TYPES[path.extname(safe).toLowerCase()] || "application/octet-stream";
    return new NextResponse(new Uint8Array(buf), {
      headers: {
        "Content-Type": type,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new NextResponse("Not Found", { status: 404 });
  }
}
