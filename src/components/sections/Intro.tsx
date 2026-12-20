import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { photos } from "@/content/media";
import { sectionIds } from "@/lib/site";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ProjectFigure } from "@/components/project/ProjectFigure";
import { Heading } from "@/components/ui/Heading";
import { TextLink } from "@/components/ui/TextLink";

type IntroProps = { locale: Locale; dict: Dictionary };

export function Intro({ locale, dict }: IntroProps) {
  return (
    <Section id={sectionIds.about} labelledBy="intro-title" className="pt-0">
      <Container className="grid gap-x-grid gap-y-8 lg:grid-cols-12">
        <Heading level={2} id="intro-title" className="lg:col-span-4">
          {dict.intro.title}
        </Heading>
        <div className="max-w-measure lg:col-span-6 lg:col-start-6">
          <p className="text-lead text-ink">{dict.intro.lead}</p>
          <p className="mt-6 text-body text-muted">{dict.intro.body}</p>
          <p className="mt-6">
            <TextLink href={`/${locale}/hakkimizda`} className="text-small font-semibold text-ink">
              {dict.intro.moreLink}
            </TextLink>
          </p>
        </div>
        <ProjectFigure
          photo={photos.concreteFrame}
          locale={locale}
          frame="wide"
          sizes="(min-width: 64rem) 58vw, 100vw"
          className="mt-8 lg:col-span-7 lg:col-start-6 lg:mt-16"
        />
      </Container>
    </Section>
  );
}
