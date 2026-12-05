import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { sectors } from "@/content/sectors";
import { sectionIds } from "@/lib/site";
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
  const details = [
    { label: contact.address, value: contact.placeholderValue },
    { label: contact.phone, value: contact.placeholderValue },
    { label: contact.email, value: contact.placeholderValue },
  ];

  return (
    <Section id={sectionIds.contact} labelledBy="contact-title">
      <Container className="grid gap-x-grid gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Heading level={2} id="contact-title">
            {contact.title}
          </Heading>
          <p className="mt-6 max-w-lead text-lead text-ink-2">{contact.lead}</p>

          <h3 className="mt-12 font-sans text-small font-semibold text-ink">{contact.detailsTitle}</h3>
          <dl className="mt-4 space-y-3 text-small">
            {details.map((row) => (
              <div key={row.label}>
                <dt className="text-muted">{row.label}</dt>
                <dd className="text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-6 lg:col-start-6">
          <ContactForm copy={contact.form} projectTypes={projectTypes} />
        </div>
      </Container>
    </Section>
  );
}
