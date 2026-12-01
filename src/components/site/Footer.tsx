import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface/50">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <BrandMark className="h-9 w-9" />
            <div>
              <p className="font-display text-base font-semibold tracking-tight">{profile.name}</p>
              <p className="font-mono text-[11px] text-primary">
                {profile.educationSummary} · {profile.academicDuration}
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {profile.tagline}
          </p>
          <p className="mt-3 text-xs text-muted-foreground">{profile.college}</p>
        </div>

        <div>
          <p className="text-eyebrow">Directory</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            {[
              { to: "/", label: "Home" },
              { to: "/projects", label: "Projects" },
              { to: "/achievements", label: "Achievements" },
              { to: "/coding", label: "Skills & Coding" },
              { to: "/academics", label: "Academics" },
              { to: "/resume", label: "Resume" },
            ].map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-eyebrow">Direct Channels</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-3.5 py-2 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <Github className="h-3.5 w-3.5" /> GitHub <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-3.5 py-2 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <Linkedin className="h-3.5 w-3.5" /> LinkedIn <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={profile.mailto}
              aria-label="Send email"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-3.5 py-2 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <Mail className="h-3.5 w-3.5" /> Email
            </a>
          </div>
          <p className="mt-4 font-mono text-xs text-muted-foreground">{profile.email}</p>
        </div>
      </div>

      <div className="border-t border-border py-5">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {profile.name}. Engineered with React, TypeScript &amp;
            TanStack Start.
          </p>
          <p className="font-mono text-[11px]">NEURAL IDENTITY // BK</p>
        </div>
      </div>
    </footer>
  );
}
