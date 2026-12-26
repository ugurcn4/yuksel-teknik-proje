import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, getRobotsMeta } from "@/lib/seo";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { ProjectStudio } from "@/components/studio/ProjectStudio";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projeler/tasarla">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);

  return {
    title: dict.projectStudio.metaTitle,
    description: dict.projectStudio.metaDescription,
    alternates: buildAlternates(locale, "/projeler/tasarla"),
    robots: getRobotsMeta(),
  };
}

export default async function ProjectStudioPage({
  params,
}: PageProps<"/[locale]/projeler/tasarla">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return (
    <>
      <section aria-labelledby="studio-page-title" className="border-b border-rule bg-paper">
        <Container className="py-10 lg:py-12">
          <Breadcrumb
            label={dict.breadcrumb.label}
            items={[
              { label: dict.breadcrumb.home, href: `/${locale}` },
              { label: dict.breadcrumb.projects, href: `/${locale}/projeler` },
              { label: dict.projectStudio.breadcrumb, href: `/${locale}/projeler/tasarla` },
            ]}
          />
          <div className="mt-5 grid gap-x-grid gap-y-4 lg:grid-cols-12 lg:items-end">
            <Heading level={1} id="studio-page-title" className="lg:col-span-6">
              {dict.projectStudio.title}
            </Heading>
            <p className="max-w-lead text-lead text-ink-2 lg:col-span-5 lg:col-start-8">
              {dict.projectStudio.lead}
            </p>
          </div>
        </Container>
      </section>

      <Section labelledBy="studio-page-title" className="py-8 lg:py-12">
        <Container>
          <ProjectStudio locale={locale} copy={dict.projectStudio.copy} />
        </Container>
      </Section>
    </>
  );
}
