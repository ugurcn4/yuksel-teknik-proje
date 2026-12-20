import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Download, FileText } from "lucide-react";
import profilPhoto from "@/assets/photos/profil-photo.jpeg";
import { isLocale, pick } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { companyDocuments, founderProfile, principles } from "@/content/company";
import { photos } from "@/content/media";
import { buildAlternates, getRobotsMeta } from "@/lib/seo";
import { sectionIds } from "@/lib/site";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ProjectFigure } from "@/components/project/ProjectFigure";
import { LinkedInEmbed } from "@/components/sections/LinkedInEmbed";
import { ButtonLink } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";

export async function generateMetadata({ params }: PageProps<"/[locale]/hakkimizda">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  const cover = photos.concreteFrame;

  return {
    title: dict.aboutPage.metaTitle,
    description: dict.aboutPage.metaDescription,
    alternates: buildAlternates(locale, "/hakkimizda"),
    openGraph: {
      type: "website",
      locale: locale === "tr" ? "tr_TR" : "en_GB",
      url: `/${locale}/hakkimizda`,
      title: dict.aboutPage.metaTitle,
      description: dict.aboutPage.metaDescription,
      siteName: dict.brand.wordmark,
      images: [{ url: cover.src.src, width: cover.src.width, height: cover.src.height, alt: cover.alt[locale] }],
    },
    robots: getRobotsMeta(),
  };
}

export default async function AboutPage({ params }: PageProps<"/[locale]/hakkimizda">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return (
    <>
      <section aria-labelledby="about-title" className="bg-paper pb-section">
        <ProjectFigure
          photo={photos.concreteFrame}
          locale={locale}
          frame="landscape"
          sizes="100vw"
          priority
          className="sm:aspect-wide lg:aspect-auto lg:h-[42svh] lg:min-h-80 lg:max-h-[34rem]"
        />
        <Container className="pt-10">
          <Breadcrumb
            label={dict.breadcrumb.label}
            items={[
              { label: dict.breadcrumb.home, href: `/${locale}` },
              { label: dict.breadcrumb.about, href: `/${locale}/hakkimizda` },
            ]}
          />
          <div className="mt-8 grid gap-x-grid gap-y-6 lg:grid-cols-12">
            <Heading level={1} id="about-title" className="lg:col-span-5">
              {dict.aboutPage.title}
            </Heading>
            <div className="max-w-measure lg:col-span-6 lg:col-start-7">
              <p className="text-lead text-ink">{dict.aboutPage.lead}</p>
              <p className="mt-6 text-body text-ink-2">{dict.intro.body}</p>
            </div>
          </div>
        </Container>
      </section>

      <Section labelledBy="founder-heading" tone="paper-2">
        <Container className="grid gap-x-grid gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Heading level={2} id="founder-heading">
              {dict.aboutPage.founderHeading}
            </Heading>
            <div className="mt-6 flex items-center gap-4">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-control bg-paper">
                <Image
                  src={profilPhoto}
                  alt={founderProfile.name}
                  fill
                  sizes="80px"
                  placeholder="blur"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-display text-h3 font-semibold tracking-display text-ink">
                  {founderProfile.name}
                </p>
                <p className="mt-1 text-small text-muted">{pick(founderProfile.title, locale)}</p>
              </div>
            </div>
            <p className="mt-6 max-w-measure text-body text-ink-2">{pick(founderProfile.summary, locale)}</p>

            <h3 className="mt-10 font-sans text-small font-semibold text-ink">
              {dict.aboutPage.founderFocusLabel}
            </h3>
            <ul className="mt-3 space-y-2 border-t border-rule pt-4 text-body text-ink-2">
              {pick(founderProfile.focusAreas, locale).map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>

            <h3 className="mt-10 font-sans text-small font-semibold text-ink">
              {dict.aboutPage.founderExperienceHeading}
            </h3>
            <dl className="mt-3 border-t border-rule">
              {founderProfile.experience.map((item) => (
                <div key={item.key} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-12 sm:gap-x-grid">
                  <dt className="text-small text-muted sm:col-span-4">{pick(item.period, locale)}</dt>
                  <dd className="sm:col-span-8">
                    <p className="font-semibold text-ink">{pick(item.role, locale)}</p>
                    <p className="text-small text-ink-2">{pick(item.organization, locale)}</p>
                    <p className="mt-1 text-small text-muted">{pick(item.detail, locale)}</p>
                  </dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-10 font-sans text-small font-semibold text-ink">
              {dict.aboutPage.founderEducationLabel}
            </h3>
            <p className="mt-2 max-w-measure text-body text-ink-2">{pick(founderProfile.education, locale)}</p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="font-display text-h3 font-semibold tracking-display text-ink">
              {dict.aboutPage.linkedinHeading}
            </h2>
            <div className="mt-6">
              <LinkedInEmbed
                locale={locale}
                name={founderProfile.name}
                title={pick(founderProfile.title, locale)}
                vanity={founderProfile.linkedinVanity}
                profileUrl={founderProfile.linkedinUrl}
                note={dict.aboutPage.linkedinNote}
                openLabel={dict.aboutPage.linkedinOpen}
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section labelledBy="about-principles-heading">
        <Container className="grid gap-x-grid gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Heading level={2} id="about-principles-heading">
              {dict.aboutPage.approachHeading}
            </Heading>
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

      <Section labelledBy="about-documents-heading" tone="paper-2">
        <Container className="grid gap-x-grid gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Heading level={2} id="about-documents-heading">
              {dict.aboutPage.documentsHeading}
            </Heading>
            <p className="mt-4 max-w-lead text-body text-ink-2">{dict.aboutPage.documentsLead}</p>
          </div>
          <ul className="border-t border-rule lg:col-span-7 lg:col-start-6">
            {companyDocuments.map((doc) => (
              <li key={doc.key} className="border-b border-rule py-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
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
                      className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-control border border-border-strong bg-paper px-4 text-small font-semibold text-ink hover:border-ink"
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
        </Container>
      </Section>

      <Section labelledBy="about-cta-heading">
        <Container className="grid gap-x-grid gap-y-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Heading level={2} id="about-cta-heading">
              {dict.aboutPage.ctaHeading}
            </Heading>
            <p className="mt-4 max-w-measure text-lead text-ink-2">{dict.aboutPage.ctaBody}</p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            <ButtonLink href={`/${locale}#${sectionIds.contact}`}>{dict.aboutPage.ctaButton}</ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
