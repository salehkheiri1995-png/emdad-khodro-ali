import { describe, expect, it } from "vitest";
import {
  displayPhone,
  telHref,
  toPersianDigits,
  whatsappHref,
} from "@/lib/utils";
import { safeImageSrc } from "@/lib/images";

describe("phone helpers", () => {
  it("builds a clean tel link", () => {
    expect(telHref("0914 759 6020")).toBe("tel:09147596020");
    expect(telHref("+98 914 759 6020")).toBe("tel:+989147596020");
  });

  it("builds a whatsapp link with encoded message", () => {
    expect(whatsappHref("989147596020", "سلام")).toContain("https://wa.me/989147596020");
    expect(whatsappHref("989147596020", "سلام")).toContain("text=");
  });

  it("formats mobile and landline numbers", () => {
    expect(displayPhone("09147596020")).toBe("۰۹۱۴ ۷۵۹ ۶۰۲۰");
    expect(displayPhone("04152631124")).toBe("۰۴۱-۵۲۶۳-۱۱۲۴");
  });

  it("converts latin digits to persian", () => {
    expect(toPersianDigits("1404")).toBe("۱۴۰۴");
  });
});

describe("safeImageSrc", () => {
  it("keeps local paths", () => {
    expect(safeImageSrc("/images/hero.webp", "/fallback.webp")).toBe("/images/hero.webp");
  });

  it("allows the production domain", () => {
    expect(
      safeImageSrc("https://emdadkhodroali.ir/wp-content/uploads/a.webp", "/fallback.webp"),
    ).toBe("https://emdadkhodroali.ir/wp-content/uploads/a.webp");
  });

  it("falls back for unknown hosts and invalid values", () => {
    expect(safeImageSrc("https://evil.example/a.png", "/fallback.webp")).toBe("/fallback.webp");
    expect(safeImageSrc("javascript:alert(1)", "/fallback.webp")).toBe("/fallback.webp");
    expect(safeImageSrc("", "/fallback.webp")).toBe("/fallback.webp");
  });
});
