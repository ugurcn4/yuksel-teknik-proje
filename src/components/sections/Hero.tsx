import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { heroVideo } from "@/content/media";
import { flagshipProject } from "@/content/projects";
import { sectorName } from "@/content/sectors";
import { sectionIds } from "@/lib/site";
import { Container } from "@/components/layout/Container";
import { HeroVideoBackground } from "@/components/media/HeroVideoBackground";
import { ProjectTitleBlock } from "@/components/project/ProjectTitleBlock";
import { Heading } from "@/components/ui/Heading";
import { ButtonLink } from "@/components/ui/Button";

type HeroProps = { locale: Locale; dict: Dictionary };

export function Hero({ locale, dict }: HeroProps) {
  const project = flagshipProject;
  const labels = dict.titleBlock;

  return (
    <section aria-labelledby="hero-title" className="pb-section">
      <div className="on-basalt relative flex min-h-[72svh] max-h-[54rem] items-end overflow-hidden bg-basalt text-on-basalt">
        <HeroVideoBackground
          src={heroVideo.src}
          poster={heroVideo.poster}
          label={pick(heroVideo.label, locale)}
          pauseLabel={dict.services.pauseVideo}
          playLabel={dict.services.playVideo}
        />

        <Container className="relative z-10 pt-14 pb-24 sm:pt-16 sm:pb-24 lg:py-24">
          <div className="animate-hero-title max-w-2xl">
            <Heading level={1} size="h1" id="hero-title" className="text-on-basalt">
              {dict.hero.title}
            </Heading>
            <p className="mt-4 max-w-lead text-body text-on-basalt sm:text-lead">{dict.hero.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`/${locale}/projeler`}>{dict.hero.primaryAction}</ButtonLink>
              <ButtonLink
                href={`/${locale}#${sectionIds.contact}`}
                variant="secondary"
                className="border-on-basalt text-on-basalt hover:border-on-basalt hover:bg-basalt"
              >
                {dict.hero.secondaryAction}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </div>

      <Container className="pt-8 lg:pt-10">
        <aside aria-label={dict.hero.figureLabel} className="grid gap-6 bg-paper-2 p-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p className="font-display text-h3 font-semibold tracking-display text-ink">{pick(project.title, locale)}</p>
          </div>
          <ProjectTitleBlock
            columns={2}
            className="lg:col-span-8"
            rows={[
              { label: labels.category, value: pick(sectorName(project.category), locale) },
              { label: labels.scope, value: pick(project.scope, locale) },
              { label: labels.location, value: pick(project.location, locale) },
              { label: labels.status, value: pick(project.statusLabel, locale) },
            ]}
          />
        </aside>
      </Container>
    </section>
  );
}
