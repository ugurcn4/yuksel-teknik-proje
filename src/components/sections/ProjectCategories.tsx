import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { photos } from "@/content/media";
import { sectors } from "@/content/sectors";
import { sectionIds } from "@/lib/site";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { SectorList, type SectorListItem } from "./SectorList";

type ProjectCategoriesProps = { locale: Locale; dict: Dictionary };

export function ProjectCategories({ locale, dict }: ProjectCategoriesProps) {
  const items: SectorListItem[] = sectors.map((sector) => {
    const photo = photos[sector.photo];
    return {
      key: sector.key,
      name: pick(sector.name, locale),
      work: pick(sector.work, locale),
      src: photo.src,
      alt: pick(photo.alt, locale),
      focus: photo.focus,
    };
  });

  return (
    <Section id={sectionIds.categories} labelledBy="sectors-title" className="pt-0">
      <Container>
        <div className="grid gap-x-grid gap-y-6 lg:grid-cols-12">
          <Heading level={2} id="sectors-title" className="lg:col-span-4">
            {dict.sectors.title}
          </Heading>
          <p className="max-w-lead text-lead text-ink-2 lg:col-span-5 lg:col-start-6">{dict.sectors.lead}</p>
        </div>
        <div className="mt-12 lg:mt-16">
          <SectorList items={items} previewLabel={dict.sectors.previewLabel} />
        </div>
      </Container>
    </Section>
  );
}
