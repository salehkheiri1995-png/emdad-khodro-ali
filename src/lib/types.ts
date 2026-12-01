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
  | "key";

export interface Service {
  id: string;
  title: string;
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
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  order: number;
  published: boolean;
}

export interface Area {
  id: string;
  name: string;
  slug: string;
  description: string;
  published: boolean;
}

export interface Package {
  id: string;
  name: string;
  price: string;
  duration: string;
  features: string[];
  popular: boolean;
  published: boolean;
}

export type LeadStatus = "new" | "contacted" | "done";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  service: string;
  message: string;
  status: LeadStatus;
  createdAt: string;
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
  hours: string;
  mapUrl: string;
  email: string;
  logo: string;
  heroImage: string;
  heroTitle: string;
  heroText: string;
  seoTitle: string;
  seoDescription: string;
}

export type PaymentStatus = "pending" | "paid" | "failed" | "cancelled";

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
  leads: Lead[];
  payments: Payment[];
}

export type CollectionName =
  | "services"
  | "posts"
  | "faqs"
  | "areas"
  | "packages"
  | "leads"
  | "payments";
