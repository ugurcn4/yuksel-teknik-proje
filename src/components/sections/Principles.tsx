import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { principles } from "@/content/company";
import { sectionIds } from "@/lib/site";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";

type PrinciplesProps = { locale: Locale; dict: Dictionary };

export function Principles({ locale, dict }: PrinciplesProps) {
  return (
    <Section id={sectionIds.principles} labelledBy="principles-title">
      <Container className="grid gap-x-grid gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Heading level={2} id="principles-title">
            {dict.principles.title}
          </Heading>
          <p className="mt-6 max-w-lead text-lead text-ink-2">{dict.principles.lead}</p>
        </div>

        <dl className="border-t border-rule lg:col-span-7 lg:col-start-6">
          {principles.map((item) => (
            <div key={item.key} className="grid gap-2 border-b border-rule py-6 sm:grid-cols-12 sm:gap-x-grid">
              <dt className="font-display text-h3 font-semibold tracking-display text-ink sm:col-span-5">
                {pick(item.title, locale)}
              </dt>
              <dd className="max-w-measure text-body text-ink-2 sm:col-span-7">{pick(item.body, locale)}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
