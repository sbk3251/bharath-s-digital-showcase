import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Award, ExternalLink, FileCheck2, Trophy } from "lucide-react";
import {
  achievements,
  achievementFilters,
  participationTrack,
  type AchievementTier,
} from "@/data/achievements";
import { PageHeader, Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements — Bharath Kumar S" },
      {
        name: "description",
        content:
          "Hackathon wins, finalist placements (Creatathon Winner, SquidHack’26, SmartAithon’26), and competition track.",
      },
    ],
  }),
  component: AchievementsPage,
});

function AchievementsPage() {
  const [filter, setFilter] = useState<AchievementTier | "All">("All");
  const shown = filter === "All" ? achievements : achievements.filter((a) => a.tier === filter);

  return (
    <>
      <PageHeader
        indexLabel="04 // RECOGNITION"
        eyebrow="Achievements"
        title="Hackathons, Finals & Presentations"
        description="Verified competition placements, verified certificates, and rapid prototyping across college and national hackathons."
      />

      <Section
        indexLabel="01 // PODIUM"
        eyebrow="Verified Placements"
        title="Winner & Finalist Highlights"
      >
        <div className="mb-8 flex flex-wrap gap-2">
          {achievementFilters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-4 py-1.5 font-mono text-xs transition-colors",
                filter === f
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface-2 text-muted-foreground hover:text-foreground",
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {shown.map((a, idx) => (
            <Reveal key={a.id} delay={idx * 0.05}>
              <article className="surface-card flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium",
                        a.tier === "Winner"
                          ? "bg-primary/15 text-primary"
                          : "bg-indigo/15 text-indigo",
                      )}
                    >
                      <Trophy className="h-3.5 w-3.5" /> {a.position}
                    </span>
                    <Award className="h-4 w-4 text-muted-foreground" />
                  </div>

                  <h2 className="mt-5 font-display text-2xl font-bold">{a.title}</h2>
                  <p className="mt-1 font-mono text-xs text-primary">{a.event}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.summary}</p>
                </div>

                {a.certificateUrl && (
                  <a
                    href={a.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/45 hover:text-primary"
                  >
                    <FileCheck2 className="h-3.5 w-3.5 text-primary" /> View Certificate
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        indexLabel="02 // TRACK"
        eyebrow="Participation"
        title="Hackathons & Technical Presentations"
        className="border-t border-border bg-surface/40"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {participationTrack.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04}>
              <div className="surface-card flex h-full flex-col justify-between p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-muted-foreground uppercase">
                    {item.kind}
                  </span>
                  <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] text-primary">
                    {item.highlight}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold">{item.name}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
