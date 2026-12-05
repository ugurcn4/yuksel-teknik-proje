import type { Dictionary } from "@/i18n/get-dictionary";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ProjectTitleBlock } from "@/components/project/ProjectTitleBlock";
import { Heading } from "@/components/ui/Heading";

type ExperienceProps = { dict: Dictionary };

export function Experience({ dict }: ExperienceProps) {
  const { rows, pending } = dict.experience;
  return (
    <Section labelledBy="experience-title" tone="paper-2">
      <Container className="grid gap-x-grid gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Heading level={2} id="experience-title">
            {dict.experience.title}
          </Heading>
          <p className="mt-6 max-w-lead text-small text-muted">{dict.experience.note}</p>
        </div>
        <ProjectTitleBlock
          className="lg:col-span-6 lg:col-start-6"
          rows={Object.values(rows).map((label) => ({ label, value: pending }))}
        />
      </Container>
    </Section>
  );
}
