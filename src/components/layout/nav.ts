import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { sectionIds } from "@/lib/site";

export type NavItem = { href: string; label: string };

export function getNavItems(dict: Dictionary, locale: Locale): NavItem[] {
  return [
    { href: `/${locale}/projeler`, label: dict.nav.projects },
    { href: `/${locale}/blog`, label: dict.nav.blog },
    { href: `/${locale}/hakkimizda`, label: dict.nav.about },
    { href: `/${locale}#${sectionIds.services}`, label: dict.nav.services },
    { href: `/${locale}#${sectionIds.contact}`, label: dict.nav.contact },
  ];
}
