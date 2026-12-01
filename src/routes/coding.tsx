import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Award, Code2, ExternalLink } from "lucide-react";
import { codingPlatforms } from "@/data/codingPlatforms";
import { certificateCategories, certificates, type CertificateCategory } from "@/data/certificates";
import { skillCategories } from "@/data/skills";
import { PageHeader, Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/coding")({
  head: () => ({
    meta: [
      { title: "Skills, Coding & Certifications — Bharath Kumar S" },
      {
        name: "description",
        content:
          "Problem-solving milestones across SkillRack (1000+), LeetCode (100+), and CodeChef (30+), technical stack, and verified certifications.",
      },
    ],
  }),
  component: CodingPage,
});

function CodingPage() {
  const [filter, setFilter] = useState<CertificateCategory | "All">("All");
  const shown = filter === "All" ? certificates : certificates.filter((c) => c.category === filter);

  return (
    <>
      <PageHeader
        indexLabel="05 // SKILLS & CODING"
        eyebrow="Engineering & DSA"
        title="Technical Stack, Coding Profiles & Certifications"
        description="Algorithmic problem-solving across SkillRack, LeetCode, and CodeChef, paired with verified full-stack and AI engineering credentials."
      />

      <Section indexLabel="01 // PLATFORMS" eyebrow="Problem Solving" title="Coding Platforms">
        <div className="grid gap-6 md:grid-cols-3">
          {codingPlatforms.map((p, idx) => (
            <Reveal key={p.id} delay={idx * 0.05}>
              <div className="surface-card relative flex h-full flex-col justify-between overflow-hidden p-6">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[2px]"
                  style={{ backgroundColor: p.accentColor }}
                />
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground">{p.platform}</span>
                    <Code2 className="h-4 w-4 text-primary" />
                  </div>
                  <p className="mt-4 font-display text-4xl font-bold tracking-tight">
                    {p.solvedCount}
                  </p>
                  <p className="mt-1 font-mono text-xs text-primary">{p.metricLabel}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.focus}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        indexLabel="02 // MATRIX"
        eyebrow="Technical Skills"
        title="Languages, Frameworks & Tools"
        className="border-y border-border bg-surface/40"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group, idx) => (
            <Reveal key={group.id} delay={idx * 0.04}>
              <div className="surface-card h-full p-6">
                <p className="font-mono text-[11px] text-primary">{group.code}</p>
                <h3 className="mt-2 text-lg font-semibold">{group.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {group.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        indexLabel="03 // CREDENTIALS"
        eyebrow="Certifications"
        title="Academic, Internship & Hackathon Credentials"
      >
        <div className="mb-8 flex flex-wrap gap-2">
          {certificateCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={cn(
                "rounded-full border px-4 py-1.5 font-mono text-xs transition-colors",
                filter === cat
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface-2 text-muted-foreground hover:text-foreground",
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.04}>
              <div className="surface-card flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] text-primary">
                      {cert.category}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">{cert.year}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{cert.title}</h3>
                  <p className="mt-1 font-mono text-xs text-indigo">{cert.issuer}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{cert.note}</p>
                </div>

                <div className="mt-5 border-t border-border pt-4">
                  {cert.verificationUrl ? (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-primary hover:underline"
                    >
                      View Certificate <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                      <Award className="h-3.5 w-3.5 text-primary" /> Verified on Resume
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
