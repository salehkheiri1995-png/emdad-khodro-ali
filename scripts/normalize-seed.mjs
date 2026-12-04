import { readFileSync, writeFileSync } from "node:fs";

const file = "data/db.json";
const db = JSON.parse(readFileSync(file, "utf8"));

function clean(value) {
  if (typeof value === "string") {
    return value
      .replaceAll("هشت‌رود", "هشترود")
      .replaceAll("هشت رود", "هشترود")
      .replaceAll("تجیهزات", "تجهیزات");
  }
  if (Array.isArray(value)) return value.map(clean);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, clean(item)]));
  }
  return value;
}

const settings = clean(db.settings);
Object.assign(settings, {
  city: settings.city || "هشترود",
  region: settings.region || "آذربایجان شرقی",
  country: settings.country || "IR",
  streetAddress: settings.streetAddress || "جاده صوفیلار",
  postalCode: settings.postalCode || "",
  latitude: settings.latitude || "37.4758",
  longitude: settings.longitude || "47.0508",
  priceRange: settings.priceRange || "تماس بگیرید",
  foundingYear: settings.foundingYear || "",
  sameAs: Array.isArray(settings.sameAs) ? settings.sameAs : [],
  instagram: settings.instagram || "",
  telegram: settings.telegram || "",
  reviewUrl: settings.reviewUrl || "",
  googleSiteVerification: settings.googleSiteVerification || "",
  gaMeasurementId: settings.gaMeasurementId || "",
  gtmId: settings.gtmId || "",
  address: "هشترود، جاده صوفیلار، آذربایجان شرقی",
});
db.settings = settings;

const now = "2026-12-04T00:00:00.000Z";
for (const key of ["services", "posts", "faqs", "areas", "packages"]) {
  db[key] = (db[key] || []).map((item) => clean({ ...item, updatedAt: item.updatedAt || now }));
}

const areaDetails = {
  hashtrod: {
    routes: ["جاده هشترود – میانه", "جاده هشترود – بستان‌آباد", "جاده هشترود – قره‌آغاج"],
    landmarks: ["میدان اصلی شهر", "جاده صوفیلار", "ورودی آزادراه پیامبر اعظم"],
  },
  "ghareh-aghaj": {
    routes: ["جاده قره‌آغاج – هشترود", "جاده قره‌آغاج – میانه"],
    landmarks: ["میدان قره‌آغاج", "جاده اصلی هشترود – میانه"],
  },
  "nazar-kahrizi": {
    routes: ["جاده نظرکهریزی – هشترود", "مسیرهای روستایی اطراف"],
    landmarks: ["مرکز نظرکهریزی", "جاده اصلی هشترود – میانه"],
  },
  tikmehdash: {
    routes: ["جاده تیکمه‌داش – هشترود", "مسیرهای کوهستانی اطراف"],
    landmarks: ["مرکز تیکمه‌داش", "جاده‌های روستایی اطراف"],
  },
  bostanabad: {
    routes: ["جاده بستان‌آباد – هشترود", "جاده بستان‌آباد – تبریز"],
    landmarks: ["میدان بستان‌آباد", "مسیر آزادراه پیامبر اعظم"],
  },
  "payambar-azam-highway": {
    routes: ["آزادراه پیامبر اعظم", "مسیر هشترود – میانه", "مسیر هشترود – تبریز"],
    landmarks: ["کیلومترهای آزادراه", "مجتمع‌های خدماتی مسیر"],
  },
};

db.areas = db.areas.map((area) => ({
  ...area,
  routes: areaDetails[area.slug]?.routes || area.routes || [],
  landmarks: areaDetails[area.slug]?.landmarks || area.landmarks || [],
}));

db.packages = db.packages.map((item) => ({
  ...item,
  amount: typeof item.amount === "number" ? item.amount : 0,
}));

writeFileSync(file, `${JSON.stringify(db, null, 2)}\n`, "utf8");
console.log("seed normalized");
