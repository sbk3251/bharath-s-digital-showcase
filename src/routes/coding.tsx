import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { codingPlatforms } from "@/data/codingPlatforms";
import { certificateCategories, certificates, type CertificateCategory } from "@/data/certificates";
import { languages, skillGroups } from "@/data/skills";
import { PageHeader, Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/coding")({
  head: () => ({
    meta: [
      { title: "Coding Profiles & Skills — Bharath Kumar S." },
      {
        name: "description",
        content:
          "Competitive programming profiles on LeetCode, HackerRank, GeeksforGeeks and CodeChef, plus languages, technical skills and certifications.",
      },
      { property: "og:title", content: "Coding Profiles & Skills — Bharath Kumar S." },
      {
        property: "og:description",
        content: "Problem solving stats, technical skill stack and verified certifications.",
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
        eyebrow="Coding"
        title="Problem solving, skills & certifications"
        description="Consistent practice across competitive programming platforms, backed by a full-stack and machine learning skill set."
      />

      <Section eyebrow="Platforms" title="Where I practise">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {codingPlatforms.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <div className="surface-card flex h-full flex-col p-6">
                <div className="flex items-center gap-3">
                  <img
                    src={p.logo}
                    alt={`${p.platform} logo`}
                    loading="lazy"
                    className="h-9 w-9 rounded-lg bg-surface-2 p-1.5"
                  />
                  <div>
                    <h3 className="text-base font-semibold">{p.platform}</h3>
                    <p className="font-mono text-xs text-muted-foreground">@{p.username}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>

                <dl className="mt-5 grid grid-cols-2 gap-3">
                  {p.stats.map((s) => (
                    <div key={s.label} className="rounded-lg border border-border bg-surface-2/60 p-3">
                      <dt className="text-[0.68rem] uppercase tracking-wider text-muted-foreground">
                        {s.label}
                      </dt>
                      <dd className="mt-1 font-display text-sm font-semibold">{s.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-4 flex flex-wrap gap-2">
                  {p.badges.map((b) => (
                    <span
                      key={b}
                      className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground"
                    >
                      {b}
                    </span>
                  ))}
                </div>

                <a
                  href={p.profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm text-primary hover:underline"
                >
                  {p.cta} <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Languages"
        title="Programming languages"
        className="border-t border-border bg-surface/40"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {languages.map((l, i) => (
            <Reveal key={l.name} delay={i * 0.04}>
              <div className="surface-card h-full p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold">{l.name}</h3>
                  <span className="rounded-full bg-primary/12 px-2.5 py-1 text-xs text-primary">
                    {l.level}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{l.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section eyebrow="Stack" title="Technical skills">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.id} delay={i * 0.04}>
              <div className="surface-card h-full p-5">
                <h3 className="text-base font-semibold">{g.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{g.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((item) => (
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
        eyebrow="Certifications"
        title="Coding certificates"
        description="Verified certifications across programming, AI/ML, web development and data science."
        className="border-t border-border bg-surface/40"
      >
        <div className="mb-8 flex flex-wrap gap-2">
          {certificateCategories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-colors",
                filter === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface text-muted-foreground hover:text-foreground",
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.04}>
              <div className="surface-card h-full overflow-hidden">
                <img
                  src={c.image}
                  alt={`${c.title} certificate`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-5">
                  <p className="text-eyebrow">{c.category}</p>
                  <h3 className="mt-2 text-base font-semibold">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {c.organization} · {c.date}
                  </p>
                  <a
                    href={c.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
                  >
                    Verify <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
