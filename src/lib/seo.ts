import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/config";
import { allowIndexing, siteUrl } from "@/lib/site";

export function buildAlternates(locale: Locale, subPath = ""): Metadata["alternates"] {
  const normalized = subPath ? (subPath.startsWith("/") ? subPath : `/${subPath}`) : "";
  return {
    canonical: `/${locale}${normalized}`,
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, `/${l}${normalized}`])),
      "x-default": `/tr${normalized}`,
    },
  };
}

export function getRobotsMeta(): Metadata["robots"] {
  return allowIndexing ? { index: true, follow: true } : { index: false, follow: false };
}

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${normalized}`;
}
