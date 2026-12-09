export type IconName =
  | "truck"
  | "wrench"
  | "battery"
  | "tire"
  | "route"
  | "tow"
  | "shield"
  | "clock"
  | "phone"
  | "map"
  | "fuel"
  | "key"
  | "search";

export interface Service {
  id: string;
  title: string;
  h1?: string;
  slug: string;
  summary: string;
  details: string;
  bullets: string[];
  icon: IconName;
  image: string;
  order: number;
  published: boolean;
  seoTitle: string;
  seoDescription: string;
  updatedAt?: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  published: boolean;
  coverImage?: string;
  tags?: string[];
  author?: string;
  featured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  canonical?: string;
  updatedAt?: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  order: number;
  published: boolean;
  updatedAt?: string;
}

export interface Area {
  id: string;
  name: string;
  slug: string;
  description: string;
  content?: string;
  h1?: string;
  seoDescription?: string;
  faqs?: Array<{ question: string; answer: string }>;
  kind?: "city" | "route";
  routes?: string[];
  landmarks?: string[];
  published: boolean;
  updatedAt?: string;
}

export interface Package {
  id: string;
  name: string;
  price: string;
  amount?: number;
  duration: string;
  features: string[];
  popular: boolean;
  published: boolean;
  updatedAt?: string;
}

export type LeadStatus = "new" | "contacted" | "done";

export interface Lead {
  id: string;
  code?: string;
  name: string;
  phone: string;
  service: string;
  message: string;
  status: LeadStatus;
  createdAt: string;
  source?: string;
  page?: string;
  latitude?: number;
  longitude?: number;
  updatedAt?: string;
}

export interface Settings {
  businessName: string;
  tagline: string;
  description: string;
  manager: string;
  phonePrimary: string;
  phones: string[];
  whatsapp: string;
  address: string;
  streetAddress: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  latitude: string;
  longitude: string;
  hours: string;
  mapUrl: string;
  email: string;
  logo: string;
  heroImage: string;
  heroTitle: string;
  heroText: string;
  seoTitle: string;
  seoDescription: string;
  priceRange: string;
  foundingYear: string;
  sameAs: string[];
  instagram: string;
  telegram: string;
  reviewUrl: string;
  googleSiteVerification: string;
  gaMeasurementId: string;
  gtmId: string;
  hiddenNav: string[];
}

export type PaymentStatus = "pending" | "paid" | "failed" | "cancelled";

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  order: number;
  published: boolean;
  updatedAt?: string;
}

export interface Payment {
  id: string;
  authority: string;
  amount: number;
  description: string;
  packageId?: string;
  status: PaymentStatus;
  refId?: string;
  createdAt: string;
  paidAt?: string;
}

export interface Database {
  settings: Settings;
  services: Service[];
  posts: Post[];
  faqs: Faq[];
  areas: Area[];
  packages: Package[];
  gallery: GalleryPhoto[];
  leads: Lead[];
  payments: Payment[];
}

export type CollectionName =
  | "services"
  | "posts"
  | "faqs"
  | "areas"
  | "packages"
  | "gallery"
  | "leads"
  | "payments";
