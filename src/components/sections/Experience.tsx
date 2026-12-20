import type { Dictionary } from "@/i18n/get-dictionary";
import { sectionIds } from "@/lib/site";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { AnimatedCounter } from "./AnimatedCounter";

type ExperienceProps = { dict: Dictionary };

export function Experience({ dict }: ExperienceProps) {
  const { rows, suffixes } = dict.experience;
  const yearsOfExperience = Math.max(1, new Date().getFullYear() - 2017);

  const metrics = [
    { label: rows.experienceYears, target: yearsOfExperience, suffix: suffixes.years },
    { label: rows.totalProjects, target: 7, suffix: suffixes.projects },
    { label: rows.substations, target: 6, suffix: "" },
    { label: rows.active, target: 1, suffix: "" },
  ];

  return (
    <Section id={sectionIds.experience} labelledBy="experience-title" tone="paper-2">
      <Container className="grid gap-x-grid gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Heading level={2} id="experience-title">
            {dict.experience.title}
          </Heading>
          <p className="mt-6 max-w-lead text-small text-muted">{dict.experience.note}</p>
        </div>

        <dl className="grid bg-paper-2 tabular-nums lg:col-span-6 lg:col-start-6">
          {metrics.map((item) => (
            <div
              key={item.label}
              className="grid grid-cols-5 items-baseline gap-4 border-t border-rule py-4 first:border-t-0"
            >
              <dt className="col-span-3 text-small text-muted">{item.label}</dt>
              <dd className="col-span-2 text-right font-display text-h2 font-semibold tracking-display text-ink">
                <AnimatedCounter target={item.target} suffix={item.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
