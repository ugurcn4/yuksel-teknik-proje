import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { sectionIds } from "@/lib/site";

export type NavItem = { href: string; label: string };

export function getNavItems(dict: Dictionary, locale: Locale): NavItem[] {
  return [
    { href: `/${locale}#${sectionIds.projects}`, label: dict.nav.projects },
    { href: `/${locale}#${sectionIds.categories}`, label: dict.nav.sectors },
    { href: `/${locale}#${sectionIds.services}`, label: dict.nav.services },
    { href: `/${locale}#${sectionIds.company}`, label: dict.nav.company },
    { href: `/${locale}#${sectionIds.contact}`, label: dict.nav.contact },
  ];
}
