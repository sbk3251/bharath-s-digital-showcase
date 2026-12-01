import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";
import { academicHighlights, academicTimeline, coreAcademicFocus } from "@/data/academics";
import { PageHeader, Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/academics")({
  head: () => ({
    meta: [
      { title: "Academics — Bharath Kumar S" },
      {
        name: "description",
        content:
          "Academic journey of Bharath Kumar S — B.Tech Artificial Intelligence & Data Science at Sri Eshwar College of Engineering (9.34 CGPA), HSLC (94%), and SSLC (91%).",
      },
    ],
  }),
  component: AcademicsPage,
});

function AcademicsPage() {
  return (
    <>
      <PageHeader
        indexLabel="06 // EDUCATION"
        eyebrow="Academics"
        title="Academic Foundation"
        description="Consistent academic performance from secondary schooling through undergraduate specialization in Artificial Intelligence & Data Science."
      />

      <Section>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {academicHighlights.map((h, idx) => (
            <Reveal key={h.label} delay={idx * 0.05}>
              <div className="surface-card h-full p-6">
                <p className="text-eyebrow">{h.label}</p>
                <p className="mt-3 font-display text-3xl font-bold text-primary">{h.value}</p>
                <p className="mt-1.5 text-xs text-muted-foreground">{h.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        indexLabel="01 // TIMELINE"
        eyebrow="Progression"
        title="Education History"
        className="border-y border-border bg-surface/40"
      >
        <div className="relative border-l border-border pl-6 sm:pl-10">
          {academicTimeline.map((entry, idx) => (
            <Reveal key={entry.id} delay={idx * 0.06}>
              <div className="relative pb-10 last:pb-0">
                <span className="absolute -left-[31px] grid h-6 w-6 place-items-center rounded-full border border-primary/40 bg-background sm:-left-[47px]">
                  <GraduationCap className="h-3 w-3 text-primary" />
                </span>
                <div className="surface-card p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-eyebrow">{entry.period}</p>
                      <h3 className="mt-2 text-xl font-semibold">{entry.level}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{entry.institution}</p>
                    </div>
                    <span className="rounded-full border border-primary/30 bg-primary/12 px-3 py-1 font-mono text-xs font-medium text-primary">
                      {entry.score}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {entry.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        indexLabel="02 // DOMAINS"
        eyebrow="Coursework & Practice"
        title="Core Areas of Study"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coreAcademicFocus.map((area, idx) => (
            <Reveal key={area.title} delay={idx * 0.04}>
              <div className="surface-card h-full p-6">
                <h3 className="text-base font-semibold">{area.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {area.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
