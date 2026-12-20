import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import tr from "@/i18n/dictionaries/tr";

export default function LocaleNotFound() {
  return (
    <Section labelledBy="not-found-title" className="flex-1">
      <Container className="py-12 lg:py-20">
        <p className="font-display text-display font-semibold tracking-display text-ink tabular-nums">404</p>
        <Heading level={1} id="not-found-title" className="mt-4">
          {tr.notFound.title}
        </Heading>
        <p className="mt-6 max-w-measure text-lead text-ink-2">{tr.notFound.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/tr">{tr.notFound.homeButton}</ButtonLink>
          <ButtonLink href="/tr/projeler" variant="secondary">
            {tr.notFound.projectsButton}
          </ButtonLink>
          <Link
            href="/en"
            className="inline-flex min-h-12 items-center px-3 text-small text-ink-2 underline decoration-accent underline-offset-4 hover:text-ink"
          >
            English home
          </Link>
        </div>
      </Container>
    </Section>
  );
}
