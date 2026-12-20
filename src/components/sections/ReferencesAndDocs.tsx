import { Download, FileText } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { companyDocuments, references } from "@/content/company";
import { sectionIds } from "@/lib/site";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";

type ReferencesAndDocsProps = { locale: Locale; dict: Dictionary };

export function ReferencesAndDocs({ locale, dict }: ReferencesAndDocsProps) {
  return (
    <Section id={sectionIds.references} labelledBy="references-title">
      <Container className="grid gap-x-grid gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Heading level={2} id="references-title">
            {dict.references.title}
          </Heading>
          <p className="mt-6 max-w-lead text-body text-muted">{dict.references.lead}</p>

          {references.length > 0 ? (
            <ul className="mt-8 border-t border-rule">
              {references.map((item) => (
                <li key={item.key} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-2">
                  <span className="font-semibold text-ink">{item.name}</span>
                  <span className="text-small text-muted">{pick(item.sector, locale)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-8 bg-paper-2 p-6">
              <p className="font-display text-h3 font-semibold tracking-display text-ink">
                {dict.references.emptyTitle}
              </p>
              <p className="mt-2 max-w-measure text-small text-ink-2">{dict.references.emptyBody}</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <h3 className="font-display text-h2 font-semibold tracking-display text-ink">
            {dict.references.documentsTitle}
          </h3>
          <ul className="mt-8 border-t border-rule">
            {companyDocuments.map((doc) => (
              <li key={doc.key} className="border-b border-rule py-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="flex items-center gap-2 font-semibold text-ink">
                      <FileText aria-hidden size={18} strokeWidth={1.5} className="shrink-0 text-accent" />
                      {pick(doc.title, locale)}
                    </p>
                    <p className="mt-2 max-w-measure text-small text-ink-2">{pick(doc.description, locale)}</p>
                  </div>
                  {doc.href ? (
                    <a
                      href={doc.href}
                      download
                      className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-control border border-border-strong px-4 text-small font-semibold text-ink transition-colors duration-150 hover:border-ink"
                    >
                      <Download aria-hidden size={16} strokeWidth={1.5} />
                      {dict.references.download}
                    </a>
                  ) : (
                    <span className="shrink-0 text-caption text-muted">{pick(doc.meta, locale)}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
