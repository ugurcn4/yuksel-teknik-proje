import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Box, Info } from "lucide-react";
import { isLocale, pick } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { photos } from "@/content/media";
import {
  getAvailableProjectStatuses,
  getAvailableProjectYears,
  getPublishedProjects,
  projectStatusOptions,
} from "@/content/projects";
import { sectorName, sectors } from "@/content/sectors";
import { buildAlternates, getRobotsMeta } from "@/lib/seo";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ProjectFigure } from "@/components/project/ProjectFigure";
import { ProjectPortfolio, type PortfolioProjectItem } from "@/components/project/ProjectPortfolio";
import { ButtonLink } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";

export async function generateMetadata({ params }: PageProps<"/[locale]/projeler">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  const cover = photos.besyuzevler3;

  return {
    title: dict.projectsPage.metaTitle,
    description: dict.projectsPage.metaDescription,
    alternates: buildAlternates(locale, "/projeler"),
    openGraph: {
      type: "website",
      locale: locale === "tr" ? "tr_TR" : "en_GB",
      url: `/${locale}/projeler`,
      title: dict.projectsPage.metaTitle,
      description: dict.projectsPage.metaDescription,
      siteName: dict.brand.wordmark,
      images: [{ url: cover.src.src, width: cover.src.width, height: cover.src.height, alt: cover.alt[locale] }],
    },
    robots: getRobotsMeta(),
  };
}

export default async function ProjectsPage({ params }: PageProps<"/[locale]/projeler">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  const published = getPublishedProjects();
  const years = getAvailableProjectYears();
  const activeStatusKeys = new Set(getAvailableProjectStatuses());
  const hasPlaceholder = published.some((project) => project.isPlaceholder);

  const items: PortfolioProjectItem[] = published.map((project) => {
    const cover = photos[project.coverImage];
    return {
      id: project.id,
      slug: project.slug,
      href: `/${locale}/projeler/${project.slug}`,
      title: pick(project.title, locale),
      categoryKey: project.category,
      categoryLabel: pick(sectorName(project.category), locale),
      location: pick(project.location, locale),
      year: project.year,
      yearLabel: project.year ? String(project.year) : dict.projects.yearPending,
      statusKey: project.status,
      statusLabel: pick(project.statusLabel, locale),
      description: pick(project.description, locale),
      imageSrc: cover.src,
      imageAlt: pick(cover.alt, locale),
      imageFocus: cover.focus,
      frame: project.frame,
      isPlaceholder: project.isPlaceholder,
    };
  });

  const categories = sectors.map((sector) => ({ key: sector.key, label: pick(sector.name, locale) }));
  const statuses = projectStatusOptions
    .filter((option) => activeStatusKeys.has(option.key))
    .map((option) => ({ key: option.key, label: pick(option.label, locale) }));

  return (
    <>
      <section aria-labelledby="projects-page-title" className="bg-paper">
        <ProjectFigure
          photo={photos.besyuzevler3}
          locale={locale}
          frame="landscape"
          sizes="100vw"
          priority
          className="sm:aspect-wide lg:aspect-auto lg:h-[42svh] lg:min-h-80 lg:max-h-[34rem]"
        />
        <Container className="py-12 lg:py-16">
          <Breadcrumb
            label={dict.breadcrumb.label}
            items={[
              { label: dict.breadcrumb.home, href: `/${locale}` },
              { label: dict.breadcrumb.projects, href: `/${locale}/projeler` },
            ]}
          />
          <div className="mt-6 grid gap-x-grid gap-y-6 lg:grid-cols-12 lg:items-end">
            <Heading level={1} id="projects-page-title" className="lg:col-span-6">
              {dict.projectsPage.title}
            </Heading>
            <p className="max-w-lead text-lead text-ink-2 lg:col-span-5 lg:col-start-8">
              {dict.projectsPage.lead}
            </p>
          </div>
          <div className="on-basalt mt-8 flex flex-col justify-between gap-6 rounded-control bg-basalt p-6 text-on-basalt sm:flex-row sm:items-center lg:p-8">
            <div className="max-w-measure">
              <p className="text-caption font-semibold uppercase tracking-wider text-accent-on-dark">
                {dict.projectsPage.studioCallout.eyebrow}
              </p>
              <h2 className="mt-1 font-display text-h3 font-semibold text-on-basalt">
                {dict.projectsPage.studioCallout.title}
              </h2>
              <p className="mt-2 text-small text-on-basalt-muted">
                {dict.projectsPage.studioCallout.body}
              </p>
            </div>
            <ButtonLink href={`/${locale}/projeler/tasarla`} variant="primary" className="shrink-0">
              <Box aria-hidden size={18} />
              {dict.projectsPage.studioCallout.cta}
            </ButtonLink>
          </div>

          {hasPlaceholder && (
            <p className="mt-8 flex max-w-measure gap-3 bg-paper-2 p-4 text-small text-ink">
              <Info aria-hidden size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-accent" />
              {dict.projectsPage.placeholderNotice}
            </p>
          )}
        </Container>
      </section>

      <Section labelledBy="projects-page-title" className="pt-0">
        <Container>
          <ProjectPortfolio
            items={items}
            categories={categories}
            years={years}
            statuses={statuses}
            copy={{
              filters: dict.projectsPage.filters,
              loadMore: dict.projectsPage.loadMore,
              viewProject: dict.projectsPage.viewProject,
              showingAll: dict.projectsPage.showingAll,
              placeholderTag: dict.projects.placeholderTag,
            }}
            pageSize={4}
          />
        </Container>
      </Section>
    </>
  );
}
