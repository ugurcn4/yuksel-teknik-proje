import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { constructionVideo } from "@/content/media";
import { services } from "@/content/services";
import { sectionIds } from "@/lib/site";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { AmbientVideo } from "@/components/media/AmbientVideo";
import { Heading } from "@/components/ui/Heading";

type CapabilitiesProps = { locale: Locale; dict: Dictionary };

export function Capabilities({ locale, dict }: CapabilitiesProps) {
  return (
    <Section id={sectionIds.services} labelledBy="services-title" tone="basalt">
      <Container className="grid gap-x-grid gap-y-12 lg:grid-cols-12 lg:items-start">
        <AmbientVideo
          src={constructionVideo.src}
          placeholder={constructionVideo.placeholder}
          label={pick(constructionVideo.label, locale)}
          pauseLabel={dict.services.pauseVideo}
          playLabel={dict.services.playVideo}
          className="aspect-landscape lg:sticky lg:top-28 lg:col-span-7 lg:aspect-portrait"
        />
        <div className="lg:col-span-4 lg:col-start-9">
          <Heading level={2} id="services-title">
            {dict.services.title}
          </Heading>
          <p className="mt-6 text-lead text-on-basalt-muted">{dict.services.lead}</p>
          <dl className="mt-12 space-y-8">
            {services.map((service) => (
              <div key={service.key}>
                <dt className="font-display text-h3 font-semibold tracking-display text-on-basalt">
                  {pick(service.name, locale)}
                </dt>
                <dd className="mt-2 text-body text-on-basalt-muted">{pick(service.summary, locale)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  );
}
