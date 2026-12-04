import { NextResponse } from "next/server";
import { clearSession } from "@/lib/auth";
import { isSameOrigin, sameOriginError } from "@/lib/http";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return sameOriginError();
  await clearSession();
  return NextResponse.json({ ok: true });
}
