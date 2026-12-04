import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getSettings, updateSettings } from "@/lib/data";
import { isSameOrigin, sameOriginError } from "@/lib/http";
import { revalidateSite } from "@/lib/revalidate";
import { settingsSchema } from "@/lib/validation";
import type { Settings } from "@/lib/types";

const arrayKeys = new Set<keyof Settings>(["phones", "sameAs", "hiddenNav"]);
const arrayLimits: Partial<Record<keyof Settings, number>> = {
  phones: 8,
  sameAs: 10,
  hiddenNav: 20,
};

export async function GET() {
  return NextResponse.json(await getSettings());
}

export async function PUT(request: Request) {
  if (!isSameOrigin(request)) return sameOriginError();
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) {
    return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 });
  }

  const input: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(body)) {
    if (!(key in settingsSchema.shape)) continue;
    if (arrayKeys.has(key as keyof Settings)) {
      const list = Array.isArray(value) ? value : String(value ?? "").split(/[,،]/);
      input[key] = list
        .map((item) => String(item).trim())
        .filter(Boolean)
        .slice(0, arrayLimits[key as keyof Settings] ?? 8);
    } else {
      input[key] = value;
    }
  }

  const parsed = settingsSchema.safeParse(input);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "اطلاعات وارد شده معتبر نیست." },
      { status: 400 },
    );
  }

  const next = await updateSettings(parsed.data as Partial<Settings>);
  revalidateSite();
  return NextResponse.json(next);
}
