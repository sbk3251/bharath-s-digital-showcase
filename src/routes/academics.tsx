import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";
import { academicGallery, academicHighlights, academicTimeline, areasOfStudy } from "@/data/academics";
import { PageHeader, Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/academics")({
  head: () => ({
    meta: [
      { title: "Academics — Bharath Kumar S." },
      {
        name: "description",
        content:
          "Academic journey from school to B.Tech in Artificial Intelligence & Data Science, including scores, coursework and campus life.",
      },
      { property: "og:title", content: "Academics — Bharath Kumar S." },
      {
        property: "og:description",
        content: "School to B.Tech AI & Data Science: scores, coursework and campus life.",
      },
    ],
  }),
  component: AcademicsPage,
});

function AcademicsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Academics"
        title="Education & academic journey"
        description="From school fundamentals to an engineering specialisation in Artificial Intelligence and Data Science."
      />

      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {academicHighlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 0.05}>
              <div className="surface-card h-full p-5">
                <p className="text-eyebrow">{h.label}</p>
                <p className="mt-3 font-display text-2xl font-semibold">{h.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{h.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section eyebrow="Timeline" title="Step by step" className="border-t border-border bg-surface/40">
        <div className="relative border-l border-border pl-6 sm:pl-10">
          {academicTimeline.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.06}>
              <div className="relative pb-10 last:pb-0">
                <span className="absolute -left-[31px] grid h-6 w-6 place-items-center rounded-full border border-border bg-background sm:-left-[47px]">
                  <GraduationCap className="h-3 w-3 text-primary" />
                </span>
                <div className="surface-card p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-eyebrow">{t.period}</p>
                      <h3 className="mt-2 text-xl font-semibold">{t.level}</h3>
                      <p className="text-sm text-muted-foreground">
                        {t.institution} · {t.field}
                      </p>
                    </div>
                    <span className="rounded-full bg-primary/12 px-3 py-1 font-mono text-xs text-primary">
                      {t.score}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.detail}</p>
                  <ul className="mt-4 grid gap-2">
                    {t.points.map((p) => (
                      <li key={p} className="flex gap-2 text-sm text-muted-foreground">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Coursework"
        title="Areas of study"
        description="The subjects that shape how I approach problems and build systems."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {areasOfStudy.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.04}>
              <div className="surface-card h-full p-5">
                <h3 className="text-base font-semibold">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Gallery"
        title="Campus & academic life"
        className="border-t border-border bg-surface/40"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {academicGallery.map((g, i) => (
            <Reveal key={g.src + i} delay={i * 0.04}>
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-xl border border-border object-cover"
              />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
