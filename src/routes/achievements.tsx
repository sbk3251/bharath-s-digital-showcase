import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Award, Trophy } from "lucide-react";
import { achievements, achievementTypes, type AchievementType } from "@/data/achievements";
import { PageHeader, Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements — Bharath Kumar S." },
      {
        name: "description",
        content:
          "Hackathon wins, competition placements, recognitions and workshops with event photos and certificates.",
      },
      { property: "og:title", content: "Achievements — Bharath Kumar S." },
      {
        property: "og:description",
        content: "Hackathon wins, competitions and recognitions with photos and certificates.",
      },
    ],
  }),
  component: AchievementsPage,
});

function AchievementsPage() {
  const [filter, setFilter] = useState<AchievementType | "All">("All");
  const shown = filter === "All" ? achievements : achievements.filter((a) => a.type === filter);

  return (
    <>
      <PageHeader
        eyebrow="Achievements"
        title="Hackathons, competitions & recognition"
        description="Where the projects were tested against the clock, a jury and a room full of other teams."
      />

      <Section>
        <div className="mb-10 flex flex-wrap gap-2">
          {achievementTypes.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-colors",
                filter === t
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface text-muted-foreground hover:text-foreground",
              )}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid gap-8">
          {shown.map((a, i) => (
            <Reveal key={a.id} delay={i * 0.05}>
              <article className="surface-card grid gap-6 p-6 lg:grid-cols-[1.25fr_1fr]">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-primary/12 px-3 py-1 text-xs text-primary">
                      <Trophy className="h-3.5 w-3.5" /> {a.position}
                    </span>
                    <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                      {a.type}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">{a.date}</span>
                  </div>
                  <h2 className="mt-4 text-xl font-semibold">{a.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {a.event} · {a.organizer}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{a.summary}</p>
                  <ul className="mt-4 grid gap-2">
                    {a.details.map((d) => (
                      <li key={d} className="flex gap-2 text-sm text-muted-foreground">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 inline-flex items-center gap-2 text-xs text-muted-foreground">
                    <Award className="h-3.5 w-3.5 text-primary" /> Certificate on file
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {a.photos.map((src, idx) => (
                    <img
                      key={src + idx}
                      src={src}
                      alt={`${a.event} photo ${idx + 1}`}
                      loading="lazy"
                      className="aspect-[4/3] w-full rounded-lg border border-border object-cover"
                    />
                  ))}
                  <img
                    src={a.certificate}
                    alt={`${a.title} certificate`}
                    loading="lazy"
                    className="col-span-2 aspect-[16/9] w-full rounded-lg border border-border object-cover"
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
