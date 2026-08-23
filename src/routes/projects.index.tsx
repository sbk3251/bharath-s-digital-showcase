import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { projectCategories, projects, type ProjectCategory } from "@/data/projects";
import { PageHeader, Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects — Bharath Kumar S." },
      {
        name: "description",
        content:
          "AI, machine learning, web and hackathon projects with full case studies covering problem, solution, architecture and outcome.",
      },
      { property: "og:title", content: "Projects — Bharath Kumar S." },
      {
        property: "og:description",
        content: "Case studies of AI/ML, web and hackathon projects built end to end.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProjectCategory | "All">("All");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        p.title,
        p.tagline,
        p.description,
        p.category,
        ...p.technologies.flatMap((t) => t.items),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, category]);

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Things I've designed, built and shipped"
        description="Each project is a full case study — the problem, the approach, the architecture and what actually came out of it."
      />

      <Section>
        <div className="flex flex-col gap-5">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or technologies…"
              aria-label="Search projects"
              className="w-full rounded-full border border-border bg-surface py-3 pl-11 pr-4 text-sm outline-none placeholder:text-muted-foreground focus:border-primary"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {projectCategories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm transition-colors",
                  category === c
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface text-muted-foreground hover:text-foreground",
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <p className="text-sm text-muted-foreground">
            {results.length} {results.length === 1 ? "project" : "projects"}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {results.map((p, i) => (
            <Reveal key={p.slug} delay={Math.min(i, 6) * 0.04}>
              <Link
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="surface-card block h-full overflow-hidden transition-transform hover:-translate-y-1"
              >
                <img
                  src={p.coverImage}
                  alt={`${p.title} cover`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-eyebrow">{p.category}</p>
                    <span className="font-mono text-xs text-muted-foreground">{p.year}</span>
                  </div>
                  <h2 className="mt-2 text-lg font-semibold">{p.title}</h2>
                  <p className="mt-1 text-sm text-primary">{p.tagline}</p>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-primary">
                    Read case study <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {results.length === 0 && (
          <p className="mt-12 text-center text-sm text-muted-foreground">
            No projects match that search yet.
          </p>
        )}
      </Section>
    </>
  );
}
