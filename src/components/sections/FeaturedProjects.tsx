import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { photos } from "@/content/media";
import { featuredProjects } from "@/content/projects";
import { sectorName } from "@/content/sectors";
import { sectionIds } from "@/lib/site";
import { cx } from "@/lib/cx";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ProjectFigure } from "@/components/project/ProjectFigure";
import { Heading } from "@/components/ui/Heading";

type FeaturedProjectsProps = { locale: Locale; dict: Dictionary };

/** Placement per index position: mixed ratios and offsets so the grid never reads as uniform cards. */
const layout = [
  { item: "md:col-span-2 lg:col-span-8", sizes: "(min-width: 64rem) 62vw, 100vw" },
  { item: "lg:col-span-4", sizes: "(min-width: 64rem) 30vw, (min-width: 48rem) 50vw, 100vw" },
  { item: "lg:col-span-6 lg:col-start-2 lg:mt-16", sizes: "(min-width: 64rem) 46vw, (min-width: 48rem) 50vw, 100vw" },
  { item: "lg:col-span-4 lg:col-start-9 lg:mt-40", sizes: "(min-width: 64rem) 30vw, (min-width: 48rem) 50vw, 100vw" },
  { item: "md:col-span-2 lg:col-span-9 lg:col-start-4 lg:mt-8", sizes: "(min-width: 64rem) 70vw, 100vw" },
];

export function FeaturedProjects({ locale, dict }: FeaturedProjectsProps) {
  return (
    <Section id={sectionIds.projects} labelledBy="projects-title">
      <Container>
        <div className="grid gap-x-grid gap-y-4 lg:grid-cols-12 lg:items-end">
          <Heading level={2} id="projects-title" className="lg:col-span-6">
            {dict.projects.title}
          </Heading>
          <p className="max-w-lead text-small text-muted lg:col-span-4 lg:col-start-9">{dict.projects.note}</p>
        </div>

        <ul className="mt-12 grid items-start gap-x-grid gap-y-14 md:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-y-20">
          {featuredProjects.map((project, index) => {
            const place = layout[index % layout.length];
            return (
              <li key={project.slug} className={cx(place.item)}>
                <article aria-labelledby={`project-${project.slug}`}>
                  <ProjectFigure photo={photos[project.photo]} locale={locale} frame={project.frame} sizes={place.sizes} />
                  <h3
                    id={`project-${project.slug}`}
                    className="mt-4 max-w-head-3 font-display text-h3 font-semibold tracking-display text-ink"
                  >
                    {pick(project.title, locale)}
                  </h3>
                  <p className="mt-1 text-small text-muted">{pick(sectorName(project.sector), locale)}</p>
                  <p className="text-small text-muted">{pick(project.scope, locale)}</p>
                </article>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
