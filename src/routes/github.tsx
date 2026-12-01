import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { githubProfile } from "@/data/profile";
import { projects } from "@/data/projects";
import { PageHeader, Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/github")({
  head: () => ({
    meta: [
      { title: "GitHub — Bharath Kumar S" },
      {
        name: "description",
        content:
          "GitHub profile (@bharathkumar3251) and engineering focus areas for Bharath Kumar S.",
      },
    ],
  }),
  component: GitHubPage,
});

function GitHubPage() {
  return (
    <>
      <PageHeader
        indexLabel="CHANNEL // GITHUB"
        eyebrow="Open Source & Code"
        title="GitHub Profile"
        description={githubProfile.summary}
      >
        <a
          href={githubProfile.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Github className="h-4 w-4" /> @{githubProfile.username}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </PageHeader>

      <Section indexLabel="01 // FOCUS" eyebrow="Repositories & Domains" title="Engineering Areas">
        <div className="grid gap-5 md:grid-cols-3">
          {githubProfile.focusAreas.map((area, idx) => (
            <Reveal key={area} delay={idx * 0.05}>
              <div className="surface-card h-full p-6">
                <p className="font-mono text-xs text-primary">0{idx + 1}</p>
                <p className="mt-3 text-base font-medium leading-relaxed text-foreground">{area}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {projects.map((p, idx) => (
            <Reveal key={p.slug} delay={idx * 0.05}>
              <Link
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="surface-card flex h-full flex-col justify-between p-6 transition-colors hover:border-primary/40"
              >
                <div>
                  <p className="font-mono text-xs text-primary">{p.shortCategory}</p>
                  <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-primary">
                  Inspect case study <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
