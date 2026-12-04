import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import { isAdmin } from "@/lib/auth";
import { backupDatabase } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  }

  try {
    const file = await backupDatabase();
    const buffer = await fs.readFile(file);
    const name = file.split(/[\\/]/).pop() || "emdad-backup.db";
    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Disposition": `attachment; filename="${name}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("[backup]", error);
    return NextResponse.json({ error: "تهیه نسخه پشتیبان ناموفق بود." }, { status: 500 });
  }
}
