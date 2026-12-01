import { createFileRoute } from "@tanstack/react-router";
import { Download, ExternalLink, Github, Linkedin, Mail } from "lucide-react";
import { internshipExperience, profile } from "@/data/profile";
import { academicTimeline } from "@/data/academics";
import { skillCategories } from "@/data/skills";
import { projects } from "@/data/projects";
import { achievements } from "@/data/achievements";
import { certificates } from "@/data/certificates";
import { codingPlatforms } from "@/data/codingPlatforms";
import { PageHeader, Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Bharath Kumar S" },
      {
        name: "description",
        content:
          "Downloadable resume PDF and complete verified overview of Bharath Kumar S — Education, Projects, SWYNEX Internship, Achievements, Coding Profiles, and Technical Skills.",
      },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  return (
    <>
      <PageHeader
        indexLabel="DOCUMENT // CV"
        eyebrow="Resume"
        title="Bharath Kumar S — Resume"
        description="Structured single-page overview matching the latest verified resume, with direct PDF download."
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={profile.resumeUrl}
            download="Bharath_Kumar_S_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Download className="h-4 w-4" /> Download Resume PDF
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40"
          >
            <ExternalLink className="h-4 w-4 text-primary" /> Open PDF in New Tab
          </a>
        </div>
      </PageHeader>

      <Section>
        <Reveal>
          <div className="surface-card flex flex-wrap items-center justify-between gap-5 p-6">
            <div>
              <h2 className="font-display text-2xl font-bold">{profile.name}</h2>
              <p className="mt-1 font-mono text-xs text-primary">{profile.role}</p>
              <p className="mt-2 inline-flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-3.5 w-3.5 text-primary" /> {profile.email}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-2 text-xs text-foreground transition-colors hover:border-primary/40"
              >
                <Github className="h-3.5 w-3.5 text-primary" /> GitHub
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-2 text-xs text-foreground transition-colors hover:border-indigo/40"
              >
                <Linkedin className="h-3.5 w-3.5 text-indigo" /> LinkedIn
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Reveal delay={0.04}>
            <div className="surface-card h-full p-6">
              <p className="text-eyebrow">Education</p>
              <div className="mt-5 grid gap-5">
                {academicTimeline.map((entry) => (
                  <div key={entry.id} className="border-l border-border pl-4">
                    <p className="text-sm font-semibold">{entry.level}</p>
                    <p className="text-sm text-muted-foreground">{entry.institution}</p>
                    <p className="mt-0.5 font-mono text-xs text-primary">
                      {entry.period} · {entry.score}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="surface-card h-full p-6">
              <p className="text-eyebrow">Internship Experience</p>
              <div className="mt-5 grid gap-4">
                {internshipExperience.map((exp) => (
                  <div key={exp.id}>
                    <p className="text-sm font-semibold">
                      {exp.role} · <span className="text-primary">{exp.company}</span>
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-muted-foreground">{exp.period}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {exp.summary}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <p className="text-eyebrow">Coding Profiles</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {codingPlatforms.map((cp) => (
                    <span
                      key={cp.id}
                      className="rounded-lg border border-border bg-surface-2 px-3 py-1.5 font-mono text-xs"
                    >
                      {cp.platform}: <strong className="text-primary">{cp.solvedCount}</strong>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="surface-card h-full p-6">
              <p className="text-eyebrow">Projects</p>
              <div className="mt-5 grid gap-5">
                {projects
                  .filter((p) => p.tier === "flagship" && p.slug !== "nalamcamp")
                  .map((p) => (
                    <div key={p.slug}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-semibold">{p.title}</p>
                        {p.liveUrl && (
                          <a
                            href={p.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-xs text-primary hover:underline"
                          >
                            Website ↗
                          </a>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{p.overview}</p>
                      <p className="mt-1.5 font-mono text-xs text-primary/90">
                        {p.allTech.join(" · ")}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="surface-card h-full p-6">
              <p className="text-eyebrow">Achievements &amp; Certifications</p>
              <ul className="mt-5 grid gap-2.5">
                {achievements.map((a) => (
                  <li key={a.id} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      <strong className="text-foreground">{a.title}</strong> ({a.event}) —{" "}
                      {a.position}
                    </span>
                  </li>
                ))}
                {certificates
                  .filter((c) => c.category === "Academic & Industry")
                  .map((c) => (
                    <li key={c.id} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo" />
                      <span>
                        <strong className="text-foreground">{c.title}</strong> — {c.issuer} (
                        {c.year})
                      </span>
                    </li>
                  ))}
              </ul>

              <div className="mt-6 border-t border-border pt-5">
                <p className="text-eyebrow">Technical Skills</p>
                <div className="mt-3 grid gap-2.5">
                  {skillCategories.map((g) => (
                    <p key={g.id} className="text-xs leading-relaxed text-muted-foreground">
                      <strong className="text-foreground">{g.title}:</strong> {g.items.join(" · ")}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
