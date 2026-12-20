import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { companyLinks, contactConfig, getWhatsAppHref } from "@/lib/site";
import { Container } from "./Container";
import { getNavItems } from "./nav";

type SiteFooterProps = { locale: Locale; dict: Dictionary };

const footerLink =
  "underline decoration-transparent underline-offset-4 transition-colors duration-150 hover:text-on-basalt hover:decoration-accent-on-dark";

export function SiteFooter({ locale, dict }: SiteFooterProps) {
  const items = getNavItems(dict, locale);
  const year = new Date().getFullYear();
  const whatsappHref = getWhatsAppHref(dict.contact.whatsappPrefill);

  return (
    <footer className="on-basalt bg-basalt text-on-basalt">
      <Container className="grid gap-x-grid gap-y-12 py-section lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Image
            src="/brand/logo-light.svg"
            alt={dict.brand.wordmark}
            width={142}
            height={64}
            className="h-14 w-auto"
          />
          <p className="mt-5 max-w-lead text-small text-on-basalt-muted">{dict.hero.lead}</p>
          <p className="mt-4 text-small text-on-basalt-muted">
            <a href={companyLinks.linkedinFounder} target="_blank" rel="noopener noreferrer" className={footerLink}>
              LinkedIn
            </a>
          </p>
        </div>

        <nav aria-labelledby="footer-nav" className="lg:col-span-3 lg:col-start-6">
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
          <h2 className="font-sans text-small font-semibold">{dict.footer.contactTitle}</h2>
          <dl className="mt-4 space-y-3 text-small text-on-basalt-muted">
            <div>
              <dt className="sr-only">{dict.contact.address}</dt>
              <dd>{contactConfig.address ? pick(contactConfig.address, locale) : dict.contact.placeholderValue}</dd>
            </div>
            {contactConfig.phoneDisplay && contactConfig.phoneHref ? (
              <div>
                <dt className="sr-only">{dict.contact.phone}</dt>
                <dd>
                  <a href={contactConfig.phoneHref} className={footerLink}>
                    {contactConfig.phoneDisplay}
                  </a>
                </dd>
              </div>
            ) : null}
            {contactConfig.email ? (
              <div>
                <dt className="sr-only">{dict.contact.email}</dt>
                <dd>
                  <a href={`mailto:${contactConfig.email}`} className={footerLink}>
                    {contactConfig.email}
                  </a>
                </dd>
              </div>
            ) : null}
            {whatsappHref ? (
              <div>
                <dt className="sr-only">{dict.contact.whatsapp}</dt>
                <dd>
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={footerLink}>
                    {dict.contact.whatsappCta}
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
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
