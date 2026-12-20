"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { cx } from "@/lib/cx";

type LanguageSwitchProps = {
  locale: Locale;
  label: string;
  switchTo: string;
  switchToLabel: string;
  className?: string;
};

function swapLocalePath(pathname: string | null, targetLocale: Locale): string {
  if (!pathname) return `/${targetLocale}`;
  const segments = pathname.split("/");
  if (segments.length > 1 && isLocale(segments[1] ?? "")) {
    segments[1] = targetLocale;
    return segments.join("/") || `/${targetLocale}`;
  }
  return `/${targetLocale}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

export function LanguageSwitch({ locale, label, switchTo, switchToLabel, className }: LanguageSwitchProps) {
  const pathname = usePathname();
  const other: Locale = locale === "tr" ? "en" : "tr";
  const href = swapLocalePath(pathname, other);

  return (
    <nav aria-label={label} className={className}>
      <Link
        href={href}
        hrefLang={other}
        lang={other}
        aria-label={switchToLabel}
        className={cx(
          "inline-flex min-h-11 items-center text-small text-ink-2 underline decoration-transparent underline-offset-4 transition-colors duration-150 hover:text-ink hover:decoration-accent",
        )}
      >
        {switchTo}
      </Link>
    </nav>
  );
}
