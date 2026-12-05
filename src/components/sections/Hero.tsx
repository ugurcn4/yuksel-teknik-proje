import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { photos } from "@/content/media";
import { flagshipProject } from "@/content/projects";
import { sectorName } from "@/content/sectors";
import { sectionIds } from "@/lib/site";
import { Container } from "@/components/layout/Container";
import { ProjectFigure } from "@/components/project/ProjectFigure";
import { ProjectTitleBlock } from "@/components/project/ProjectTitleBlock";
import { Heading } from "@/components/ui/Heading";
import { ButtonLink } from "@/components/ui/Button";

type HeroProps = { locale: Locale; dict: Dictionary };

export function Hero({ locale, dict }: HeroProps) {
  const project = flagshipProject;
  const labels = dict.titleBlock;

  return (
    <section aria-labelledby="hero-title" className="pb-section">
      <ProjectFigure
        photo={photos[project.photo]}
        locale={locale}
        frame="landscape"
        sizes="100vw"
        priority
        className="animate-hero-reveal sm:aspect-wide lg:aspect-auto lg:h-hero"
      />

      <Container className="grid gap-x-grid gap-y-10 pt-10 lg:grid-cols-12 lg:pt-0">
        <div className="animate-hero-title lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:pt-10">
          <Heading level={1} id="hero-title" className="lg:max-w-none">
            {dict.hero.title}
          </Heading>
          <p className="mt-4 max-w-lead text-lead text-ink-2">{dict.hero.lead}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={`/${locale}#${sectionIds.projects}`}>{dict.hero.primaryAction}</ButtonLink>
            <ButtonLink href={`/${locale}#${sectionIds.contact}`} variant="secondary">
              {dict.hero.secondaryAction}
            </ButtonLink>
          </div>
        </div>

        <aside
          aria-label={dict.hero.figureLabel}
          className="relative bg-paper-2 px-6 pt-5 pb-3 lg:col-span-4 lg:row-start-1 lg:-mt-32"
        >
          <p className="font-display text-h3 font-semibold tracking-display text-ink">{pick(project.title, locale)}</p>
          <ProjectTitleBlock
            className="mt-4 border-t border-rule"
            rows={[
              { label: labels.sector, value: pick(sectorName(project.sector), locale) },
              { label: labels.scope, value: pick(project.scope, locale) },
              { label: labels.client, value: pick(project.client, locale) },
              { label: labels.location, value: pick(project.location, locale) },
              { label: labels.status, value: pick(project.status, locale) },
            ]}
          />
        </aside>
      </Container>
    </section>
  );
}
