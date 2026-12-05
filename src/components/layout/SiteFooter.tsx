import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { mediaCredits } from "@/content/media";
import { Container } from "./Container";
import { getNavItems } from "./nav";

type SiteFooterProps = { locale: Locale; dict: Dictionary };

const footerLink =
  "underline decoration-transparent underline-offset-4 transition-colors duration-150 hover:text-on-basalt hover:decoration-accent-on-dark";

export function SiteFooter({ locale, dict }: SiteFooterProps) {
  const items = getNavItems(dict, locale);
  const year = new Date().getFullYear();

  return (
    <footer className="on-basalt bg-basalt text-on-basalt">
      <Container className="grid gap-x-grid gap-y-12 py-section lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-display text-h3 font-semibold tracking-display">{dict.brand.wordmark}</p>
          <p className="mt-4 max-w-lead text-small text-on-basalt-muted">{dict.footer.temporary}</p>
        </div>

        <nav aria-labelledby="footer-nav" className="lg:col-span-2 lg:col-start-6">
          <h2 id="footer-nav" className="font-sans text-small font-semibold">
            {dict.footer.navTitle}
          </h2>
          <ul className="mt-4 space-y-1 text-small text-on-basalt-muted">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={`inline-flex min-h-11 items-center ${footerLink}`}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4 lg:col-start-9">
          <h2 className="font-sans text-small font-semibold">{dict.footer.creditsTitle}</h2>
          <ul className="mt-4 grid gap-x-6 gap-y-2 text-caption text-on-basalt-muted sm:grid-cols-2">
            {mediaCredits.map((credit) => (
              <li key={credit.url}>
                <a href={credit.url} rel="noopener noreferrer" target="_blank" className={footerLink}>
                  {credit.author}
                </a>
                <span>, {dict.footer.creditsVia}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <Container className="border-t border-ink-2 py-6">
        <p className="text-caption text-on-basalt-muted">
          © {year} {dict.brand.wordmark}. {dict.footer.rights}
        </p>
      </Container>
    </footer>
  );
}
