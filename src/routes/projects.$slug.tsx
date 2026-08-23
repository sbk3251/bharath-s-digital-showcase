import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink, FileText, Github } from "lucide-react";
import { getProject } from "@/data/projects";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Project unavailable" }, { name: "robots", content: "noindex" }],
      };
    }
    const { project } = loaderData;
    return {
      meta: [
        { title: `${project.title} — Case Study | Bharath Kumar S.` },
        { name: "description", content: project.description },
        { property: "og:title", content: `${project.title} — Case Study` },
        { property: "og:description", content: project.description },
      ],
    };
  },
  notFoundComponent: ProjectNotFound,
  component: ProjectDetail,
});

function ProjectNotFound() {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-3xl font-semibold">Project not found</h1>
      <p className="mt-3 text-sm text-muted-foreground">This case study doesn't exist.</p>
      <Link to="/projects" className="mt-6 inline-block text-sm text-primary hover:underline">
        Back to all projects
      </Link>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="surface-card p-6">
      <h2 className="text-eyebrow">{title}</h2>
      <div className="mt-3 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2">
      {items.map((i) => (
        <li key={i} className="flex gap-2">
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
          {i}
        </li>
      ))}
    </ul>
  );
}

function ProjectDetail() {
  const { project } = Route.useLoaderData();

  return (
    <>
      <header className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="container-page relative grid gap-10 py-14 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" /> All projects
            </Link>
            <p className="text-eyebrow mt-6">
              {project.category} · {project.year}
            </p>
            <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{project.title}</h1>
            <p className="mt-3 text-lg text-primary">{project.tagline}</p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {project.overview}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Github className="h-4 w-4" /> Source code
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium transition-colors hover:bg-surface-2"
              >
                <ExternalLink className="h-4 w-4" /> Live demo
              </a>
              {project.docsUrl && (
                <a
                  href={project.docsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium transition-colors hover:bg-surface-2"
                >
                  <FileText className="h-4 w-4" /> Documentation
                </a>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <img
              src={project.coverImage}
              alt={`${project.title} cover`}
              className="aspect-[16/10] w-full rounded-2xl border border-border object-cover"
            />
          </Reveal>
        </div>
      </header>

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <Block title="Problem">{project.problem}</Block>
          </Reveal>
          <Reveal delay={0.06}>
            <Block title="Solution">{project.solution}</Block>
          </Reveal>
        </div>
      </Section>

      <Section eyebrow="Capabilities" title="Key features" className="border-t border-border bg-surface/40">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {project.features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.04}>
              <div className="surface-card h-full p-5">
                <h3 className="text-base font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section eyebrow="Stack" title="Technologies used">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {project.technologies.map((t, i) => (
            <Reveal key={t.group} delay={i * 0.04}>
              <div className="surface-card h-full p-5">
                <p className="text-sm font-semibold">{t.group}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {t.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-surface-2/60 px-3 py-1 text-xs"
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
        eyebrow="Screens"
        title="Interface walkthrough"
        className="border-t border-border bg-surface/40"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {project.screenshots.map((s, i) => (
            <Reveal key={s.caption + i} delay={i * 0.04}>
              <figure className="surface-card overflow-hidden">
                <img
                  src={s.src}
                  alt={`${project.title} — ${s.caption}`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="p-4 text-sm text-muted-foreground">{s.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section eyebrow="System design" title="Architecture">
        <Reveal>
          <img
            src={project.architectureImage}
            alt={`${project.title} architecture diagram`}
            loading="lazy"
            className="w-full rounded-2xl border border-border object-cover"
          />
        </Reveal>
      </Section>

      <Section className="border-t border-border bg-surface/40">
        <div className="grid gap-6 lg:grid-cols-3">
          <Reveal>
            <Block title="My contribution">
              <List items={project.contribution} />
            </Block>
          </Reveal>
          <Reveal delay={0.06}>
            <Block title="Challenges">
              <List items={project.challenges} />
            </Block>
          </Reveal>
          <Reveal delay={0.12}>
            <Block title="Outcome">
              <List items={project.outcome} />
            </Block>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
