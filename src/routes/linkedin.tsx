import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Linkedin, Mail } from "lucide-react";
import { linkedinProfile, profile } from "@/data/profile";
import { PageHeader, Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { BrandMark } from "@/components/site/BrandMark";

export const Route = createFileRoute("/linkedin")({
  head: () => ({
    meta: [
      { title: "LinkedIn — Bharath Kumar S" },
      {
        name: "description",
        content:
          "Professional profile summary, engineering focus areas, and direct LinkedIn link for Bharath Kumar S.",
      },
    ],
  }),
  component: LinkedInPage,
});

function LinkedInPage() {
  return (
    <>
      <PageHeader
        indexLabel="CHANNEL // LINKEDIN"
        eyebrow="Professional Network"
        title="LinkedIn Profile"
        description="Connect professionally regarding AI & Data Science internships, full-stack projects, and hackathon collaborations."
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <Reveal>
            <div className="surface-card h-full p-7">
              <div className="flex items-center gap-4">
                {profile.photo ? (
                  <img
                    src={profile.photo}
                    alt={profile.name}
                    className="h-14 w-14 rounded-2xl border border-border object-cover"
                  />
                ) : (
                  <BrandMark className="h-14 w-14 shrink-0" />
                )}
                <div>
                  <h2 className="text-xl font-semibold">{profile.name}</h2>
                  <p className="mt-0.5 text-sm text-primary">{linkedinProfile.headline}</p>
                  <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                    {profile.college} · {profile.academicDuration}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {linkedinProfile.summary}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={linkedinProfile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <Linkedin className="h-4 w-4" /> Open LinkedIn Profile
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={profile.mailto}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40"
                >
                  <Mail className="h-4 w-4 text-primary" /> {profile.email}
                </a>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6">
            <Reveal delay={0.06}>
              <div className="surface-card p-6">
                <p className="text-eyebrow">Focus Areas</p>
                <ul className="mt-4 grid gap-2.5">
                  {linkedinProfile.focus.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="surface-card p-6">
                <p className="text-eyebrow">Open To</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {linkedinProfile.openTo.map((role) => (
                    <span
                      key={role}
                      className="rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-xs text-foreground"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
