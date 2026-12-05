import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { cx } from "@/lib/cx";

type LanguageSwitchProps = {
  locale: Locale;
  label: string;
  switchTo: string;
  switchToLabel: string;
  className?: string;
};

export function LanguageSwitch({ locale, label, switchTo, switchToLabel, className }: LanguageSwitchProps) {
  const other: Locale = locale === "tr" ? "en" : "tr";
  return (
    <nav aria-label={label} className={className}>
      <Link
        href={`/${other}`}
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
