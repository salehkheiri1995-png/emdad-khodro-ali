import { NextResponse } from "next/server";

type Params = { params: Promise<{ name: string }> };

/**
 * Backwards compatibility for the old upload URL (`/api/upload/<file>`).
 * The canonical route is `/api/uploads/<file>`; keep this as a single 308
 * redirect instead of duplicating file-serving logic (and accidentally
 * ignoring UPLOAD_DIR here).
 */
export async function GET(request: Request, { params }: Params) {
  const { name } = await params;
  const safe = name.replace(/[^a-zA-Z0-9._-]/g, "");
  if (!safe || safe !== name || safe.includes("..")) {
    return new NextResponse("Bad Request", { status: 400 });
  }

  return NextResponse.redirect(new URL(`/api/uploads/${safe}`, request.url), 308);
}
