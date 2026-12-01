import { siteUrl } from "./utils";
import type { Faq, Post, Service, Settings } from "./types";

export function localBusinessSchema(settings: Settings) {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: settings.businessName,
    description: settings.description,
    url: siteUrl(),
    telephone: settings.phones.map((p) => `+98${p.replace(/^0/, "")}`),
    image: `${siteUrl()}/icon.svg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "هشت رود",
      addressRegion: "آذربایجان شرقی",
      addressCountry: "IR",
    },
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
    priceRange: "$$",
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: `${siteUrl()}/services/${service.slug}`,
    provider: { "@type": "AutoRepair", name: "امداد خودرو علی" },
    areaServed: { "@type": "City", name: "هشت رود" },
  };
}

export function faqSchema(items: Faq[]) {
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

export function articleSchema(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    articleSection: post.category,
    author: { "@type": "Organization", name: "امداد خودرو علی" },
    publisher: { "@type": "Organization", name: "امداد خودرو علی" },
    mainEntityOfPage: `${siteUrl()}/blog/${post.slug}`,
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
