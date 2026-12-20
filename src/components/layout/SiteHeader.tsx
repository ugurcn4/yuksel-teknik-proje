import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { getWhatsAppHref, sectionIds } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "./Container";
import { LanguageSwitch } from "./LanguageSwitch";
import { MobileMenu } from "./MobileMenu";
import { getNavItems } from "./nav";

type SiteHeaderProps = { locale: Locale; dict: Dictionary };

export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  const items = getNavItems(dict, locale);
  const contactHref = `/${locale}#${sectionIds.contact}`;
  const whatsappHref = getWhatsAppHref(dict.contact.whatsappPrefill);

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
      <Container className="flex h-header items-center justify-between gap-4 lg:gap-6">
        <Link
          href={`/${locale}`}
          aria-label={dict.brand.homeLabel}
          className="inline-flex min-h-11 shrink-0 items-center"
        >
          <Image
            src="/brand/logo.svg"
            alt={dict.brand.wordmark}
            width={116}
            height={52}
            priority
            className="h-11 w-auto"
          />
        </Link>

        <nav aria-label={dict.nav.label} className="hidden lg:block">
          <ul className="flex items-center gap-7">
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

        <div className="flex items-center gap-3 lg:gap-5">
          <div className="hidden lg:flex lg:items-center lg:gap-5">
            {languageSwitch}
            <ButtonLink href={contactHref} className="min-h-11 px-5">
              {dict.nav.quoteCta}
            </ButtonLink>
          </div>
          <MobileMenu
            items={items}
            navLabel={dict.nav.label}
            openLabel={dict.nav.openMenu}
            closeLabel={dict.nav.closeMenu}
            ctaLabel={dict.nav.quoteCta}
            ctaHref={contactHref}
            whatsappHref={whatsappHref}
            whatsappLabel={dict.contact.whatsappCta}
            footer={languageSwitch}
          />
        </div>
      </Container>
    </header>
  );
}
