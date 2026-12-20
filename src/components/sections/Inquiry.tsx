import { MessageCircle } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { sectors } from "@/content/sectors";
import { contactConfig, getWhatsAppHref, sectionIds } from "@/lib/site";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { ContactForm } from "./ContactForm";

type InquiryProps = { locale: Locale; dict: Dictionary };

export function Inquiry({ locale, dict }: InquiryProps) {
  const { contact } = dict;
  const projectTypes = [
    ...sectors.map((sector) => ({ value: sector.key, label: pick(sector.name, locale) })),
    { value: "other", label: contact.form.projectTypeOther },
  ];

  const whatsappHref = getWhatsAppHref(contact.whatsappPrefill);

  const details = [
    {
      label: contact.address,
      value: contactConfig.address ? pick(contactConfig.address, locale) : contact.placeholderValue,
      href: null,
    },
    {
      label: contact.phone,
      value: contactConfig.phoneDisplay ?? contact.placeholderValue,
      href: contactConfig.phoneHref,
    },
    {
      label: contact.email,
      value: contactConfig.email ?? contact.placeholderValue,
      href: contactConfig.email ? `mailto:${contactConfig.email}` : null,
    },
  ];

  return (
    <Section id={sectionIds.contact} labelledBy="contact-title" tone="paper-2">
      <Container className="grid gap-x-grid gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Heading level={2} id="contact-title">
            {contact.title}
          </Heading>
          <p className="mt-6 max-w-lead text-lead text-ink-2">{contact.lead}</p>

          <h3 className="mt-10 font-sans text-small font-semibold text-ink">{contact.detailsTitle}</h3>
          <dl className="mt-4 space-y-4 text-small">
            {details.map((row) => (
              <div key={row.label}>
                <dt className="text-muted">{row.label}</dt>
                <dd className="text-ink">
                  {row.href ? (
                    <a
                      href={row.href}
                      className="underline decoration-accent underline-offset-4 transition-colors duration-150 hover:text-accent"
                    >
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 border-t border-rule pt-6">
            <p className="text-small font-semibold text-ink">{contact.whatsapp}</p>
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-12 items-center gap-2 rounded-control border border-border-strong bg-paper px-5 text-small font-semibold text-ink transition-colors duration-150 hover:border-ink"
              >
                <MessageCircle aria-hidden size={18} strokeWidth={1.5} className="text-accent" />
                {contact.whatsappCta}
              </a>
            ) : (
              <p className="mt-2 flex items-center gap-2 text-small text-muted">
                <MessageCircle aria-hidden size={18} strokeWidth={1.5} />
                {contact.whatsappPending}
              </p>
            )}
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <ContactForm copy={contact.form} projectTypes={projectTypes} />
        </div>
      </Container>
    </Section>
  );
}
