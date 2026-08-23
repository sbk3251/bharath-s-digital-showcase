import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, GitFork, Github, Star } from "lucide-react";
import { githubProfile } from "@/data/profile";
import { PageHeader, Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/github")({
  head: () => ({
    meta: [
      { title: "GitHub — Bharath Kumar S." },
      {
        name: "description",
        content:
          "Open-source repositories, language breakdown and contribution stats across AI/ML prototypes and full-stack products.",
      },
      { property: "og:title", content: "GitHub — Bharath Kumar S." },
      {
        property: "og:description",
        content: "Repositories, language breakdown and contribution activity.",
      },
    ],
  }),
  component: GitHubPage,
});

function GitHubPage() {
  const stats = [
    { label: "Repositories", value: githubProfile.stats.repositories },
    { label: "Contributions", value: githubProfile.stats.contributions },
    { label: "Followers", value: githubProfile.stats.followers },
    { label: "Stars earned", value: githubProfile.stats.stars },
  ];

  return (
    <>
      <PageHeader
        eyebrow="GitHub"
        title="Code, experiments & open source"
        description={githubProfile.summary}
      />

      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05}>
              <div className="surface-card h-full p-5">
                <p className="font-display text-3xl font-semibold text-primary">
                  {s.value.toLocaleString()}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="surface-card mt-8 p-6">
            <p className="text-eyebrow">Language breakdown</p>
            <div className="mt-5 grid gap-4">
              {githubProfile.languages.map((l) => (
                <div key={l.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span>{l.name}</span>
                    <span className="font-mono text-xs text-muted-foreground">{l.share}%</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${l.share}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-8">
          <a
            href={githubProfile.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Github className="h-4 w-4" /> View My GitHub Profile
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </Section>

      <Section
        eyebrow="Repositories"
        title="Pinned repositories"
        className="border-t border-border bg-surface/40"
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {githubProfile.repositories.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.04}>
              <a
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="surface-card flex h-full flex-col p-5 transition-transform hover:-translate-y-1"
              >
                <p className="font-mono text-sm text-primary">{r.name}</p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {r.description}
                </p>
                <div className="mt-5 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-primary" /> {r.language}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5" /> {r.stars}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3.5 w-3.5" /> {r.forks}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
