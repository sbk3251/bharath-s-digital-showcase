import { createFileRoute } from "@tanstack/react-router";
import { Download, ExternalLink, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { academicTimeline } from "@/data/academics";
import { skillGroups } from "@/data/skills";
import { featuredProjects } from "@/data/projects";
import { achievements } from "@/data/achievements";
import { certificates } from "@/data/certificates";
import { PageHeader, Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Bharath Kumar S." },
      {
        name: "description",
        content:
          "Downloadable resume plus an on-page summary of education, skills, projects, achievements and certifications.",
      },
      { property: "og:title", content: "Resume — Bharath Kumar S." },
      {
        property: "og:description",
        content: "Education, skills, projects and achievements in one page — download as PDF.",
      },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  return (
    <>
      <PageHeader
        eyebrow="Resume"
        title="The one-page version"
        description="A quick summary of everything on this site — download the PDF or read it right here."
      />

      <Section>
        <Reveal>
          <div className="surface-card flex flex-wrap items-center justify-between gap-5 p-6">
            <div>
              <h2 className="text-xl font-semibold">{profile.name}</h2>
              <p className="text-sm text-muted-foreground">{profile.role}</p>
              <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-primary" /> {profile.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-primary" /> {profile.email}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Download className="h-4 w-4" /> Download PDF
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium transition-colors hover:bg-surface-2"
              >
                <ExternalLink className="h-4 w-4" /> Open in new tab
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="grid h-11 w-11 place-items-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:text-primary"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="grid h-11 w-11 place-items-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:text-primary"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <Reveal delay={0.05}>
            <div className="surface-card h-full p-6">
              <p className="text-eyebrow">Education</p>
              <div className="mt-5 grid gap-5">
                {[...academicTimeline].reverse().map((t) => (
                  <div key={t.id} className="border-l border-border pl-4">
                    <p className="text-sm font-semibold">
                      {t.level} — {t.field}
                    </p>
                    <p className="text-sm text-muted-foreground">{t.institution}</p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {t.period} · {t.score}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="surface-card h-full p-6">
              <p className="text-eyebrow">Skills</p>
              <div className="mt-5 grid gap-4">
                {skillGroups.map((g) => (
                  <div key={g.id}>
                    <p className="text-sm font-medium">{g.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{g.items.join(" · ")}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="surface-card h-full p-6">
              <p className="text-eyebrow">Key projects</p>
              <div className="mt-5 grid gap-4">
                {featuredProjects.slice(0, 5).map((p) => (
                  <div key={p.slug}>
                    <p className="text-sm font-medium">
                      {p.title} <span className="text-muted-foreground">· {p.category}</span>
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="surface-card h-full p-6">
              <p className="text-eyebrow">Achievements & certifications</p>
              <ul className="mt-5 grid gap-2">
                {achievements.slice(0, 4).map((a) => (
                  <li key={a.id} className="flex gap-2 text-sm text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    {a.title} — {a.event} ({a.date})
                  </li>
                ))}
                {certificates.slice(0, 4).map((c) => (
                  <li key={c.id} className="flex gap-2 text-sm text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    {c.title} — {c.organization}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
