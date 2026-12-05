import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Container } from "./Container";
import { LanguageSwitch } from "./LanguageSwitch";
import { MobileMenu } from "./MobileMenu";
import { getNavItems } from "./nav";

type SiteHeaderProps = { locale: Locale; dict: Dictionary };

export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  const items = getNavItems(dict, locale);
  const languageSwitch = (
    <LanguageSwitch
      locale={locale}
      label={dict.language.label}
      switchTo={dict.language.switchTo}
      switchToLabel={dict.language.switchToLabel}
    />
  );

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <Container className="flex h-header items-center justify-between gap-6">
        <Link
          href={`/${locale}`}
          aria-label={dict.brand.homeLabel}
          className="inline-flex min-h-11 items-center font-display text-lead font-semibold tracking-display text-ink"
        >
          {dict.brand.wordmark}
        </Link>

        <nav aria-label={dict.nav.label} className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-small text-ink-2 underline decoration-transparent underline-offset-4 transition-colors duration-150 hover:text-ink hover:decoration-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden lg:block">{languageSwitch}</div>
          <MobileMenu
            items={items}
            navLabel={dict.nav.label}
            openLabel={dict.nav.openMenu}
            closeLabel={dict.nav.closeMenu}
            footer={languageSwitch}
          />
        </div>
      </Container>
    </header>
  );
}
