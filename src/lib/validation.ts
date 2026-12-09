import { z } from "zod";

const text = (max = 2000) => z.string().trim().max(max);
const requiredText = (min = 1, max = 2000) => z.string().trim().min(min).max(max);

export const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

export function normalizeDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (digit) => String(PERSIAN_DIGITS.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

export function normalizePhone(value: string): string {
  return normalizeDigits(value).replace(/[^\d+]/g, "");
}

export const slugSchema = z
  .string()
  .trim()
  .min(2)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "شناسه URL باید فقط شامل حروف انگلیسی کوچک، عدد و خط تیره باشد.");

export const leadSchema = z.object({
  name: requiredText(2, 80),
  phone: z
    .string()
    .trim()
    .transform(normalizePhone)
    .refine((value) => /^0?9\d{9}$/.test(value) || /^0\d{10}$/.test(value), {
      message: "شماره تماس معتبر وارد کنید.",
    }),
  service: text(120).optional().default(""),
  message: requiredText(5, 1000),
  website: z.string().optional().default(""),
  source: text(120).optional().default(""),
  page: text(300).optional().default(""),
  latitude: z.preprocess(
    (value) => (value === "" || value === null || value === undefined ? undefined : value),
    z.coerce.number().min(-90).max(90).optional(),
  ),
  longitude: z.preprocess(
    (value) => (value === "" || value === null || value === undefined ? undefined : value),
    z.coerce.number().min(-180).max(180).optional(),
  ),
});

export const trackSchema = z.object({
  code: z
    .string()
    .trim()
    .transform((value) => normalizeDigits(value).replace(/\D/g, ""))
    .refine((value) => /^\d{6}$/.test(value), {
      message: "کد رهگیری باید ۶ رقم باشد.",
    }),
  phone: z
    .string()
    .trim()
    .transform(normalizePhone)
    .refine((value) => /^0?9\d{9}$/.test(value) || /^0\d{10}$/.test(value), {
      message: "شماره تماس معتبر وارد کنید.",
    }),
});

export const loginSchema = z.object({
  password: z.string().min(1).max(200),
});

export const paymentCreateSchema = z.object({
  amount: z.coerce.number().int().min(1000).max(1_000_000_000).optional(),
  description: text(200).optional(),
  packageId: text(120).optional(),
});

export const serviceSchema = z.object({
  title: requiredText(2, 120),
  h1: text(200).default(""),
  slug: slugSchema,
  summary: text(500).default(""),
  details: text(8000).default(""),
  bullets: z.array(z.string().trim().min(1).max(200)).max(20).default([]),
  icon: z
    .enum(["truck", "wrench", "battery", "tire", "route", "tow", "shield", "clock", "phone", "map", "fuel", "key", "search"])
    .default("truck"),
  image: text(500).default(""),
  order: z.coerce.number().int().min(0).max(9999).default(99),
  published: z.boolean().default(true),
  seoTitle: text(200).default(""),
  seoDescription: text(400).default(""),
});

export const postSchema = z.object({
  title: requiredText(2, 200),
  slug: slugSchema,
  excerpt: text(500).default(""),
  content: text(30000).default(""),
  category: text(120).default("امداد خودرو"),
  date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "تاریخ باید YYYY-MM-DD باشد.")
    .default(() => new Date().toISOString().slice(0, 10)),
  published: z.boolean().default(true),
  coverImage: text(500).default(""),
  tags: z.array(z.string().trim().min(1).max(60)).max(15).default([]),
  author: text(120).default(""),
  featured: z.boolean().default(false),
  seoTitle: text(200).default(""),
  seoDescription: text(400).default(""),
  canonical: text(500).default(""),
});

export const faqSchema = z.object({
  question: requiredText(3, 300),
  answer: requiredText(3, 2000),
  order: z.coerce.number().int().min(0).max(9999).default(99),
  published: z.boolean().default(true),
});

export const areaSchema = z.object({
  name: requiredText(2, 120),
  slug: slugSchema,
  description: text(3000).default(""),
  h1: text(200).default(""),
  content: text(20000).default(""),
  seoDescription: text(400).default(""),
  routes: z.array(z.string().trim().min(1).max(200)).max(20).default([]),
  landmarks: z.array(z.string().trim().min(1).max(200)).max(20).default([]),
  published: z.boolean().default(true),
});

export const packageSchema = z.object({
  name: requiredText(2, 120),
  price: text(120).default("تماس بگیرید"),
  amount: z.coerce.number().int().min(0).max(1_000_000_000).optional(),
  duration: text(120).default(""),
  features: z.array(z.string().trim().min(1).max(300)).max(30).default([]),
  popular: z.boolean().default(false),
  published: z.boolean().default(true),
});

export const gallerySchema = z.object({
  src: requiredText(1, 500),
  alt: requiredText(2, 300),
  caption: text(300).default(""),
  order: z.coerce.number().int().min(0).max(9999).default(99),
  published: z.boolean().default(true),
});

export const leadPatchSchema = z.object({
  status: z.enum(["new", "contacted", "done"]).optional(),
  name: text(80).optional(),
  phone: text(20).optional(),
  service: text(120).optional(),
  message: text(1000).optional(),
});

export const schemas = {
  services: serviceSchema,
  posts: postSchema,
  faqs: faqSchema,
  areas: areaSchema,
  packages: packageSchema,
  gallery: gallerySchema,
  leads: leadSchema,
} as const;

export type CollectionSchemaName = keyof typeof schemas;

export const settingsSchema = z
  .object({
    businessName: text(120),
    tagline: text(200),
    description: text(1000),
    manager: text(120),
    phonePrimary: text(30),
    phones: z.array(z.string().trim().min(3).max(30)).max(8),
    whatsapp: text(30),
    address: text(400),
    streetAddress: text(300),
    city: text(120),
    region: text(120),
    postalCode: text(20),
    country: text(10),
    latitude: text(30),
    longitude: text(30),
    hours: text(200),
    mapUrl: text(1000),
    email: text(200),
    logo: text(500),
    heroImage: text(500),
    heroTitle: text(300),
    heroText: text(1000),
    seoTitle: text(200),
    seoDescription: text(400),
    priceRange: text(100),
    foundingYear: text(10),
    sameAs: z.array(z.string().trim().max(500)).max(10),
    instagram: text(500),
    telegram: text(500),
    reviewUrl: text(1000),
    googleSiteVerification: text(200),
    gaMeasurementId: text(50),
    gtmId: text(50),
    hiddenNav: z.array(z.string().trim().max(30)).max(20),
  })
  .partial();

export type SettingsInput = z.infer<typeof settingsSchema>;
