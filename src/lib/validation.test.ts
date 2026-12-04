import { describe, expect, it } from "vitest";
import {
  leadSchema,
  normalizeDigits,
  normalizePhone,
  slugSchema,
} from "@/lib/validation";

describe("normalizeDigits", () => {
  it("converts persian and arabic digits", () => {
    expect(normalizeDigits("۰۹۱۴")).toBe("0914");
    expect(normalizeDigits("٠٩١٤")).toBe("0914");
  });
});

describe("normalizePhone", () => {
  it("keeps digits and plus only", () => {
    expect(normalizePhone("۰۹۱۴ ۷۵۹-۶۰۲۰")).toBe("09147596020");
    expect(normalizePhone("+98 914 759 6020")).toBe("+989147596020");
  });
});

describe("slugSchema", () => {
  it("accepts english slugs", () => {
    expect(slugSchema.safeParse("flatbed-tow").success).toBe(true);
  });

  it("rejects spaces and persian slugs", () => {
    expect(slugSchema.safeParse("flatbed tow").success).toBe(false);
    expect(slugSchema.safeParse("خودروبر").success).toBe(false);
  });
});

describe("leadSchema", () => {
  it("accepts a valid lead and normalizes phone", () => {
    const result = leadSchema.safeParse({
      name: "احمد محمدی",
      phone: "۰۹۱۴۷۵۹۶۰۲۰",
      service: "خودروبر",
      message: "خودرو در جاده خاموش شده است",
    });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.phone).toBe("09147596020");
  });

  it("rejects short messages and invalid phones", () => {
    expect(
      leadSchema.safeParse({ name: "الف", phone: "123", message: "کم" }).success,
    ).toBe(false);
  });
});
