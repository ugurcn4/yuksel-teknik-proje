import Link from "next/link";
import { Box } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { photos } from "@/content/media";
import { getFeaturedProjects } from "@/content/projects";
import { sectorName } from "@/content/sectors";
import { sectionIds } from "@/lib/site";
import { cx } from "@/lib/cx";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ProjectFigure } from "@/components/project/ProjectFigure";
import { ButtonLink } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";

type FeaturedProjectsProps = { locale: Locale; dict: Dictionary };

/** Placement per index position: 4 featured cards with asymmetric ratios and offsets. */
const layout = [
  { item: "md:col-span-2 lg:col-span-8", sizes: "(min-width: 64rem) 62vw, 100vw" },
  { item: "lg:col-span-4", sizes: "(min-width: 64rem) 30vw, (min-width: 48rem) 50vw, 100vw" },
  { item: "lg:col-span-5 lg:mt-12", sizes: "(min-width: 64rem) 40vw, (min-width: 48rem) 50vw, 100vw" },
  { item: "lg:col-span-7 lg:mt-24", sizes: "(min-width: 64rem) 54vw, (min-width: 48rem) 50vw, 100vw" },
];

export function FeaturedProjects({ locale, dict }: FeaturedProjectsProps) {
  const featured = getFeaturedProjects(4);

  return (
    <Section id={sectionIds.projects} labelledBy="projects-title">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Heading level={2} id="projects-title">
            {dict.projects.title}
          </Heading>
          <ButtonLink href={`/${locale}/projeler`} variant="secondary">
            {dict.projects.allLink}
          </ButtonLink>
        </div>

        <ul className="mt-12 grid items-start gap-x-grid gap-y-14 md:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-y-16">
          {featured.map((project, index) => {
            const place = layout[index % layout.length];
            const href = `/${locale}/projeler/${project.slug}`;
            return (
              <li key={project.id} className={cx(place.item)}>
                <article aria-labelledby={`project-${project.id}`} className="group">
                  <Link href={href} className="block">
                    <ProjectFigure
                      photo={photos[project.coverImage]}
                      locale={locale}
                      frame={project.frame}
                      sizes={place.sizes}
                      imageClassName="transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </Link>
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 text-caption text-muted">
                    <span>{pick(sectorName(project.category), locale)}</span>
                    <span className="tabular-nums">{project.year ?? dict.projects.yearPending}</span>
                  </div>
                  <h3
                    id={`project-${project.id}`}
                    className="mt-1 max-w-head-3 font-display text-h3 font-semibold tracking-display text-ink"
                  >
                    <Link
                      href={href}
                      className="underline decoration-transparent underline-offset-4 transition-colors duration-150 hover:decoration-accent"
                    >
                      {pick(project.title, locale)}
                    </Link>
                  </h3>
                  <p className="mt-1 text-small text-muted">{pick(project.scope, locale)}</p>
                </article>
              </li>
            );
          })}
        </ul>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-rule pt-8 sm:flex-row sm:items-center lg:mt-20">
          <p className="max-w-measure text-body text-ink-2">{dict.projects.studioPrompt}</p>
          <ButtonLink href={`/${locale}/projeler/tasarla`} variant="primary" className="shrink-0">
            <Box aria-hidden size={18} />
            {dict.projects.studioAction}
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
