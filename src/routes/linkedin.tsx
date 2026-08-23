import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Linkedin } from "lucide-react";
import { linkedinProfile, profile } from "@/data/profile";
import { PageHeader, Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/linkedin")({
  head: () => ({
    meta: [
      { title: "LinkedIn — Bharath Kumar S." },
      {
        name: "description",
        content:
          "Professional profile summary, focus areas and collaboration opportunities, with a direct link to the LinkedIn profile.",
      },
      { property: "og:title", content: "LinkedIn — Bharath Kumar S." },
      {
        property: "og:description",
        content: "Professional summary, focus areas and what I'm open to.",
      },
    ],
  }),
  component: LinkedInPage,
});

function LinkedInPage() {
  return (
    <>
      <PageHeader
        eyebrow="LinkedIn"
        title="Professional profile"
        description="The short version of who I am professionally — and the fastest way to reach me."
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="surface-card h-full p-7">
              <div className="flex items-center gap-4">
                <img
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  className="h-16 w-16 rounded-full border border-border object-cover"
                />
                <div>
                  <h2 className="text-xl font-semibold">{profile.name}</h2>
                  <p className="text-sm text-muted-foreground">{linkedinProfile.headline}</p>
                  <p className="text-xs text-muted-foreground">{profile.location}</p>
                </div>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                {linkedinProfile.about}
              </p>
              <a
                href={linkedinProfile.url}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Linkedin className="h-4 w-4" /> View My LinkedIn Profile
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>

          <div className="grid gap-6">
            <Reveal delay={0.06}>
              <div className="surface-card p-6">
                <p className="text-eyebrow">Focus areas</p>
                <ul className="mt-4 grid gap-2">
                  {linkedinProfile.focus.map((f) => (
                    <li key={f} className="flex gap-2 text-sm text-muted-foreground">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="surface-card p-6">
                <p className="text-eyebrow">Open to</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {linkedinProfile.openTo.map((o) => (
                    <span
                      key={o}
                      className="rounded-full border border-border bg-surface-2/60 px-3 py-1 text-xs"
                    >
                      {o}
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
