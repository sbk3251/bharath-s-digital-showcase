import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="container-page grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-semibold">{profile.name}</p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">{profile.tagline}</p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" /> {profile.location}
          </p>
        </div>

        <div>
          <p className="text-eyebrow">Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {[
              { to: "/academics", label: "Academics" },
              { to: "/coding", label: "Coding" },
              { to: "/projects", label: "Projects" },
              { to: "/achievements", label: "Achievements" },
              { to: "/github", label: "GitHub" },
              { to: "/resume", label: "Resume" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-muted-foreground transition-colors hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-eyebrow">Connect</p>
          <div className="mt-4 flex gap-2">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:text-primary"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:text-primary"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{profile.email}</p>
        </div>
      </div>
      <div className="border-t border-border py-6">
        <p className="container-page text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}. Designed and built end to end.
        </p>
      </div>
    </footer>
  );
}
