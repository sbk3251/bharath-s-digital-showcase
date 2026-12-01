import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, ExternalLink, Github, Search } from "lucide-react";
import { projectCategories, projects, type Project, type ProjectFilter } from "@/data/projects";
import { PageHeader, Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { ProjectBlueprintVisual } from "@/components/site/ProjectBlueprintVisual";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects — Bharath Kumar S" },
      {
        name: "description",
        content:
          "Engineering showcase of HydroVision AI, SmartPort AI, NalamCamp, and Basic Projects including HireReadyAI.",
      },
    ],
  }),
  component: ProjectsPage,
});

function matchesFilter(p: Project, filter: ProjectFilter) {
  if (filter === "All") return true;
  if (filter === "Flagship") return p.tier === "flagship";
  if (filter === "Basic Projects") return p.tier === "basic";
  if (filter === "AI & Computer Vision") {
    return p.category.includes("Computer Vision") || p.category.includes("AI");
  }
  return p.category.includes("Full Stack") || p.category.includes("Operational");
}

function ProjectShowcaseCard({ project, delay }: { project: Project; delay: number }) {
  return (
    <Reveal delay={delay}>
      <article className="surface-card grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ProjectBlueprintVisual
            theme={project.visualTheme}
            showcaseImage={project.showcaseImage}
            workflowImage={project.workflowImage}
            title={project.title}
          />
        </div>

        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-md border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-xs text-primary">
              {project.tier === "basic" ? `BASIC ${project.index}` : project.index}
            </span>
            <span className="font-mono text-xs text-muted-foreground">{project.contextTag}</span>
          </div>

          <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">{project.title}</h2>
          <p className="mt-1 text-sm font-medium text-primary">{project.subtitle}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.overview}</p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.allTech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-[11px] text-foreground"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/projects/$slug"
              params={{ slug: project.slug }}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Inspect Architecture <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40"
              >
                Live Demo <ExternalLink className="h-3.5 w-3.5 text-primary" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40"
              >
                <Github className="h-3.5 w-3.5 text-primary" /> GitHub
              </a>
            )}
            {project.certificateUrl && (
              <a
                href={project.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-violet/40"
              >
                Internship Certificate <ExternalLink className="h-3.5 w-3.5 text-violet" />
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function ProjectsPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<ProjectFilter>("All");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (!matchesFilter(p, filter)) return false;
      if (!q) return true;
      return [p.title, p.subtitle, p.description, p.category, ...p.allTech]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [query, filter]);

  const flagshipResults = results.filter((p) => p.tier === "flagship");
  const basicResults = results.filter((p) => p.tier === "basic");

  return (
    <>
      <PageHeader
        indexLabel="02 // PRODUCTS"
        eyebrow="Engineering Showcase"
        title="Projects & Production Builds"
        description="Flagship AI & full-stack systems alongside foundational builds across computer vision, placement intelligence, and web engineering."
      />

      <Section>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by project or tech (YOLO11, Gemini AI, Spring Boot)..."
              aria-label="Search projects"
              className="w-full rounded-full border border-border bg-surface-2 py-3 pl-11 pr-4 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={cn(
                  "rounded-full border px-4 py-2 font-mono text-xs transition-colors",
                  filter === cat
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface-2 text-muted-foreground hover:text-foreground",
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Flagship Projects Section */}
        {flagshipResults.length > 0 && (
          <div className="mt-12">
            <div className="mb-6 flex items-center gap-3">
              <span className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-primary">
                01 // FLAGSHIP
              </span>
              <h2 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                Flagship Systems &amp; Production Builds
              </h2>
            </div>
            <div className="grid gap-8">
              {flagshipResults.map((p, idx) => (
                <ProjectShowcaseCard key={p.slug} project={p} delay={idx * 0.05} />
              ))}
            </div>
          </div>
        )}

        {/* Basic Projects Section */}
        {basicResults.length > 0 && (
          <div
            id="basic-projects"
            className={cn("mt-16", flagshipResults.length > 0 && "border-t border-border pt-14")}
          >
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="flex items-center gap-3">
                  <span className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-violet">
                    02 // BASIC PROJECTS
                  </span>
                  <p className="text-eyebrow">Applied AI &amp; Web Foundations</p>
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  Basic Projects
                </h2>
              </div>
              <p className="max-w-md text-sm text-muted-foreground">
                Early and foundational full-stack AI applications built to solve practical student
                and developer workflows.
              </p>
            </div>
            <div className="grid gap-8">
              {basicResults.map((p, idx) => (
                <ProjectShowcaseCard key={p.slug} project={p} delay={idx * 0.05} />
              ))}
            </div>
          </div>
        )}

        {results.length === 0 && (
          <p className="mt-12 text-center font-mono text-sm text-muted-foreground">
            No projects match &ldquo;{query}&rdquo;.
          </p>
        )}
      </Section>
    </>
  );
}
