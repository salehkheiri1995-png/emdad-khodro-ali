export const NAV_ITEMS = [
  { key: "home", href: "/", label: "صفحه نخست" },
  { key: "services", href: "/services", label: "خدمات ما" },
  { key: "mobile-mechanic", href: "/services/mobile-mechanic", label: "مکانیک سیار" },
  { key: "areas", href: "/areas", label: "مناطق" },
  { key: "packages", href: "/packages", label: "پکیج‌ها" },
  { key: "blog", href: "/blog", label: "وبلاگ" },
  { key: "about", href: "/about", label: "درباره ما" },
  { key: "contact", href: "/contact", label: "تماس با ما" },
  { key: "track", href: "/track", label: "پیگیری درخواست" },
  { key: "join", href: "/join", label: "همکاری امدادگر" },
] as const;

export type NavKey = (typeof NAV_ITEMS)[number]["key"];

/** Items shown in the utility bar rather than the main navigation. */
export const UTILITY_NAV_KEYS: NavKey[] = ["track", "join"];

export function isNavVisible(hiddenNav: string[] | undefined | null, key: NavKey): boolean {
  return !hiddenNav?.includes(key);
}

export function visibleNavItems(hiddenNav: string[] | undefined | null) {
  return NAV_ITEMS.filter((item) => isNavVisible(hiddenNav, item.key));
}
