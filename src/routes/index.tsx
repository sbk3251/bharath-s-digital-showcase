import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download, Github, Linkedin, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { featuredSkills } from "@/data/skills";
import { featuredProjects } from "@/data/projects";
import { academicHighlights } from "@/data/academics";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bharath Kumar S. — AI & Data Science Student & Developer" },
      {
        name: "description",
        content:
          "AI & Data Science student building intelligent, practical products — machine learning, full-stack engineering and hackathon-grade prototypes.",
      },
      { property: "og:title", content: "Bharath Kumar S. — AI & Data Science Portfolio" },
      {
        property: "og:description",
        content: "Applied machine learning, full-stack products and hackathon builds.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="container-page relative grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> Open to internships & placements
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.05] sm:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-4 font-mono text-sm text-primary sm:text-base">{profile.role}</p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                View Projects <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium transition-colors hover:bg-surface-2"
              >
                <Download className="h-4 w-4" /> Download Resume
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="grid h-11 w-11 place-items-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:text-primary"
                aria-label="GitHub profile"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="grid h-11 w-11 place-items-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:text-primary"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative mx-auto w-full max-w-sm">
              <div className="surface-card overflow-hidden p-2">
                <img
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  className="aspect-[4/5] w-full rounded-xl object-cover"
                  loading="eager"
                />
              </div>
              <div className="surface-card absolute -bottom-6 -left-6 hidden px-4 py-3 sm:block">
                <p className="text-eyebrow">CGPA</p>
                <p className="font-display text-2xl font-semibold">9.43</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Section className="border-y border-border bg-surface/40 py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {profile.highlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 0.06}>
              <div className="surface-card h-full p-5">
                <p className="font-display text-3xl font-semibold text-primary">{h.value}</p>
                <p className="mt-2 text-sm font-medium">{h.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">{h.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Toolkit"
        title="Technologies I build with"
        description="Languages and frameworks I use daily across machine learning, backend services and product interfaces."
      >
        <div className="flex flex-wrap gap-2.5">
          {featuredSkills.map((s, i) => (
            <Reveal key={s} delay={i * 0.03}>
              <span className="rounded-full border border-border bg-surface px-4 py-2 text-sm text-muted-foreground">
                {s}
              </span>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Selected work"
        title="Featured projects"
        description="End-to-end builds with real problem statements, from model to interface."
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.slice(0, 6).map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <Link
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="surface-card group block h-full overflow-hidden transition-transform hover:-translate-y-1"
              >
                <img
                  src={p.coverImage}
                  alt={`${p.title} cover`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-5">
                  <p className="text-eyebrow">{p.category}</p>
                  <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-primary">
                    Read case study <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium transition-colors hover:bg-surface-2"
          >
            All projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      <Section
        eyebrow="Academics"
        title="A consistent academic record"
        description="Strong fundamentals across school and engineering, with an AI & Data Science specialisation."
        className="border-t border-border bg-surface/40"
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {academicHighlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 0.06}>
              <div className="surface-card h-full p-5">
                <p className="text-eyebrow">{h.label}</p>
                <p className="mt-3 font-display text-2xl font-semibold">{h.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{h.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <Link
            to="/academics"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
          >
            Full academic journey <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
