import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import { isLocale, locales, pick } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { photos } from "@/content/media";
import { getProjectBySlug, getPublishedProjects, getSimilarProjects } from "@/content/projects";
import { sectorName } from "@/content/sectors";
import { absoluteUrl, buildAlternates, getRobotsMeta } from "@/lib/seo";
import { sectionIds } from "@/lib/site";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ProjectFigure } from "@/components/project/ProjectFigure";
import { ProjectGallery, type GalleryItem } from "@/components/project/ProjectGallery";
import { ProjectTitleBlock } from "@/components/project/ProjectTitleBlock";
import { ShareControls } from "@/components/project/ShareControls";
import { ButtonLink } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";

export function generateStaticParams() {
  const published = getPublishedProjects();
  return locales.flatMap((locale) =>
    published.map((project) => ({
      locale,
      slug: project.slug,
    })),
  );
}

export async function generateMetadata({ params }: PageProps<"/[locale]/projeler/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const dict = await getDictionary(locale);
  const title = `${pick(project.title, locale)} | ${dict.brand.wordmark}`;
  const description = pick(project.description, locale);
  const cover = photos[project.coverImage];

  return {
    title,
    description,
    alternates: buildAlternates(locale, `/projeler/${project.slug}`),
    openGraph: {
      type: "article",
      locale: locale === "tr" ? "tr_TR" : "en_GB",
      url: `/${locale}/projeler/${project.slug}`,
      title,
      description,
      siteName: dict.brand.wordmark,
      images: [{ url: cover.src.src, width: cover.src.width, height: cover.src.height, alt: pick(cover.alt, locale) }],
    },
    robots: getRobotsMeta(),
  };
}

export default async function ProjectDetailPage({ params }: PageProps<"/[locale]/projeler/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const dict = await getDictionary(locale);
  const cover = photos[project.coverImage];
  const projectTitle = pick(project.title, locale);
  const projectPath = `/${locale}/projeler/${project.slug}`;
  const canonicalUrl = absoluteUrl(projectPath);
  const similar = getSimilarProjects(project, 3);

  const galleryItems: GalleryItem[] = project.gallery.map((photoKey, index) => {
    const photo = photos[photoKey];
    return {
      id: `${project.id}-${photoKey}-${index}`,
      src: photo.src,
      alt: pick(photo.alt, locale),
      focus: photo.focus,
      shareUrl: canonicalUrl,
      creditAuthor: `${photo.credit.author}, ${photo.credit.source}`,
    };
  });

  const infoRows = [
    { label: dict.titleBlock.category, value: pick(sectorName(project.category), locale) },
    { label: dict.titleBlock.location, value: pick(project.location, locale) },
    { label: dict.titleBlock.year, value: project.year ? String(project.year) : dict.projectDetail.yearPending },
    { label: dict.titleBlock.status, value: pick(project.statusLabel, locale) },
    ...(project.client
      ? [{ label: dict.titleBlock.client, value: pick(project.client, locale) }]
      : []),
    { label: dict.titleBlock.scope, value: pick(project.scope, locale) },
  ];

  const shareCopy = {
    shareHeading: dict.projectDetail.shareHeading,
    shareNative: dict.projectDetail.shareNative,
    shareLinkedIn: dict.projectDetail.shareLinkedIn,
    shareX: dict.projectDetail.shareX,
    shareWhatsApp: dict.projectDetail.shareWhatsApp,
    copyLink: dict.projectDetail.copyLink,
    copied: dict.projectDetail.copied,
  };

  return (
    <>
      <section aria-labelledby="project-detail-title" className="bg-paper pb-section">
        <ProjectFigure
          photo={cover}
          locale={locale}
          frame="landscape"
          sizes="100vw"
          priority
          className="sm:aspect-wide lg:aspect-auto lg:h-[56svh] lg:min-h-96 lg:max-h-[42rem]"
        />

        <Container className="pt-10">
          <Breadcrumb
            label={dict.breadcrumb.label}
            items={[
              { label: dict.breadcrumb.home, href: `/${locale}` },
              { label: dict.breadcrumb.projects, href: `/${locale}/projeler` },
              { label: projectTitle, href: projectPath },
            ]}
          />

          {project.isPlaceholder && (
            <p className="mt-6 flex max-w-measure gap-3 bg-paper-2 p-4 text-small text-ink">
              <Info aria-hidden size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-accent" />
              {dict.projectDetail.placeholderBanner}
            </p>
          )}

          <div className="mt-8 grid gap-x-grid gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Heading level={1} id="project-detail-title">
                {projectTitle}
              </Heading>
              <p className="mt-6 max-w-measure text-lead text-ink-2">{pick(project.description, locale)}</p>
              <div className="mt-8">
                <ShareControls url={canonicalUrl} title={projectTitle} copy={shareCopy} />
              </div>
            </div>

            <aside aria-label={dict.titleBlock.project} className="bg-paper-2 p-6 lg:col-span-4 lg:col-start-9">
              <ProjectTitleBlock rows={infoRows} />
            </aside>
          </div>
        </Container>
      </section>

      <Section labelledBy="scope-heading" tone="paper-2">
        <Container className="grid gap-x-grid gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Heading level={2} id="scope-heading">
              {dict.projectDetail.scopeHeading}
            </Heading>
            <p className="mt-6 max-w-measure text-body text-ink">{pick(project.scope, locale)}</p>
            <h3 className="mt-8 font-display text-h3 font-semibold tracking-display text-ink">
              {dict.projectDetail.responsibilityHeading}
            </h3>
            <p className="mt-3 max-w-measure text-body text-ink-2">{pick(project.responsibilityNote, locale)}</p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Heading level={2} id="technical-heading">
              {dict.projectDetail.technicalHeading}
            </Heading>
            <ProjectTitleBlock
              columns={2}
              className="mt-6 border-t border-rule"
              rows={project.technicalDetails.map((detail) => ({
                label: pick(detail.label, locale),
                value: pick(detail.value, locale),
              }))}
            />
          </div>
        </Container>
      </Section>

      <Section labelledBy="gallery-heading">
        <Container>
          <Heading level={2} id="gallery-heading">
            {dict.projectDetail.galleryHeading}
          </Heading>
          <div className="mt-10">
            <ProjectGallery
              items={galleryItems}
              projectTitle={projectTitle}
              copy={{
                galleryHeading: dict.projectDetail.galleryHeading,
                openLightbox: dict.projectDetail.openLightbox,
                closeLightbox: dict.projectDetail.closeLightbox,
                previousPhoto: dict.projectDetail.previousPhoto,
                nextPhoto: dict.projectDetail.nextPhoto,
                photoCounter: dict.projectDetail.photoCounter,
                ...shareCopy,
              }}
            />
          </div>
        </Container>
      </Section>

      <Section labelledBy="similar-heading" tone="paper-2">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Heading level={2} id="similar-heading">
              {dict.projectDetail.similarHeading}
            </Heading>
            <Link
              href={`/${locale}/projeler`}
              className="inline-flex min-h-11 items-center gap-2 text-small font-semibold text-ink underline decoration-accent underline-offset-4 hover:text-accent"
            >
              <ArrowLeft aria-hidden size={16} strokeWidth={1.5} />
              {dict.projectDetail.backToProjects}
            </Link>
          </div>

          <ul className="mt-10 grid gap-x-grid gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {similar.map((item) => {
              const itemHref = `/${locale}/projeler/${item.slug}`;
              return (
                <li key={item.id}>
                  <article className="group">
                    <Link href={itemHref} className="block">
                      <ProjectFigure
                        photo={photos[item.coverImage]}
                        locale={locale}
                        frame="landscape"
                        sizes="(min-width: 64rem) 30vw, (min-width: 48rem) 50vw, 100vw"
                        imageClassName="transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </Link>
                    <p className="mt-4 text-caption text-muted">{pick(sectorName(item.category), locale)}</p>
                    <h3 className="mt-1 font-display text-h3 font-semibold tracking-display text-ink">
                      <Link
                        href={itemHref}
                        className="inline-flex items-baseline gap-1.5 underline decoration-transparent underline-offset-4 hover:decoration-accent"
                      >
                        {pick(item.title, locale)}
                        <ArrowUpRight aria-hidden size={16} strokeWidth={1.5} className="shrink-0" />
                      </Link>
                    </h3>
                    <p className="mt-1 text-small text-muted">{pick(item.location, locale)}</p>
                  </article>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <Section labelledBy="project-cta-heading">
        <Container className="grid gap-x-grid gap-y-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Heading level={2} id="project-cta-heading">
              {dict.projectDetail.ctaHeading}
            </Heading>
            <p className="mt-4 max-w-measure text-lead text-ink-2">{dict.projectDetail.ctaBody}</p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            <ButtonLink href={`/${locale}#${sectionIds.contact}`}>{dict.projectDetail.ctaButton}</ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
