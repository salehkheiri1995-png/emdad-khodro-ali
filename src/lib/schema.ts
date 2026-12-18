import { siteUrl } from "./utils";
import type { Area, Post, Service, Settings } from "./types";

function absolute(path: string): string {
  if (!path) return `${siteUrl()}/og.png`;
  if (/^https?:\/\//i.test(path)) return path;
  return `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

function areaServed(areas: Area[] = []) {
  return areas.map((area) => ({
    "@type": "City",
    name: area.name,
    containedInPlace: { "@type": "AdministrativeArea", name: "آذربایجان شرقی" },
  }));
}

export function localBusinessSchema(settings: Settings, areas: Area[] = []) {
  const sameAs = [
    ...(settings.sameAs ?? []),
    settings.instagram,
    settings.telegram,
    settings.reviewUrl,
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": ["AutoRepair", "LocalBusiness"],
    "@id": `${siteUrl()}/#organization`,
    name: settings.businessName,
    alternateName: ["امداد افشین", "امداد خودرو افشین", "امداد خودرو شبانه‌روزی هشترود"],
    description: settings.description,
    url: siteUrl(),
    telephone: settings.phonePrimary,
    email: settings.email || undefined,
    image: absolute(settings.heroImage || "/images/hero.webp"),
    logo: absolute(settings.logo || "/images/logo-round.webp"),
    priceRange: settings.priceRange || "$$",
    foundingDate: settings.foundingYear || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.streetAddress || undefined,
      addressLocality: settings.city || "هشترود",
      addressRegion: settings.region || "آذربایجان شرقی",
      postalCode: settings.postalCode || undefined,
      addressCountry: settings.country || "IR",
    },
    geo:
      settings.latitude && settings.longitude
        ? {
            "@type": "GeoCoordinates",
            latitude: Number(settings.latitude),
            longitude: Number(settings.longitude),
          }
        : undefined,
    hasMap: settings.mapUrl || undefined,
    sameAs: sameAs.length ? sameAs : undefined,
    areaServed: areaServed(areas),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: settings.phonePrimary,
      contactType: "emergency",
      areaServed: "IR",
      availableLanguage: ["fa"],
    },
  };
}

export function websiteSchema(settings: Settings) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl()}/#website`,
    url: siteUrl(),
    name: settings.businessName,
    description: settings.description,
    inLanguage: "fa-IR",
    publisher: { "@id": `${siteUrl()}/#organization` },
  };
}

export function serviceSchema(service: Service, settings: Settings, areas: Area[] = []) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: `${siteUrl()}/services/${service.slug}`,
    serviceType: service.title,
    provider: {
      "@type": "AutoRepair",
      "@id": `${siteUrl()}/#organization`,
      name: settings.businessName,
      telephone: settings.phonePrimary,
    },
    areaServed: areaServed(areas).length
      ? areaServed(areas)
      : [{ "@type": "City", name: settings.city || "هشترود" }],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${siteUrl()}/services/${service.slug}`,
      servicePhone: settings.phonePrimary,
    },
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  };
}

export function faqSchema(items: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function articleSchema(post: Post, settings: Settings) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    datePublished: post.date,
    dateModified: post.updatedAt || post.date,
    articleSection: post.category,
    keywords: post.tags?.length ? post.tags.join(", ") : undefined,
    inLanguage: "fa-IR",
    image: [absolute(post.coverImage || "/og.png")],
    author: {
      "@type": "Person",
      name: post.author || settings.manager || settings.businessName,
      url: `${siteUrl()}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: settings.businessName,
      logo: {
        "@type": "ImageObject",
        url: absolute(settings.logo || "/images/logo-round.webp"),
      },
    },
    mainEntityOfPage: `${siteUrl()}/blog/${post.slug}`,
    isPartOf: { "@id": `${siteUrl()}/#website` },
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl()}${item.path}`,
    })),
  };
}
