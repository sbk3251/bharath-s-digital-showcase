import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  Award,
  Briefcase,
  Code2,
  FileDown,
  FolderKanban,
  Github,
  GraduationCap,
  Home,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { useExperience } from "@/components/portal/experience-context";

export function CommandPalette({
  isLight,
  onToggleTheme,
}: {
  isLight: boolean;
  onToggleTheme: () => void;
}) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { requestReplay } = useExperience();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", down);
    return () => window.removeEventListener("keydown", down);
  }, []);

  const goRoute = (to: string) => {
    setOpen(false);
    void navigate({ to: to as "/" });
  };

  const goSection = (id: string) => {
    setOpen(false);
    if (window.location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      void navigate({ to: "/" }).then(() => {
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }, 120);
      });
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open command palette (Ctrl+K)"
        className="hidden items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground md:inline-flex"
      >
        <Search className="h-3.5 w-3.5 text-primary" />
        <span>Search</span>
        <kbd className="rounded border border-border bg-surface-2 px-1.5 py-0.5 text-[10px]">
          Ctrl+K
        </kbd>
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Jump to project, section, route, or action..." />
        <CommandList>
          <CommandEmpty>No matching destination found.</CommandEmpty>

          <CommandGroup heading="Home Sections">
            <CommandItem onSelect={() => goSection("hero")}>
              <Home /> <span>Hero Overview</span>
              <CommandShortcut>Home</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => goSection("projects")}>
              <FolderKanban /> <span>Flagship Projects Showcase</span>
              <CommandShortcut>#projects</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => goSection("experience")}>
              <Briefcase /> <span>Internship Experience (SWYNEX)</span>
              <CommandShortcut>#experience</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => goSection("skills")}>
              <Code2 /> <span>Technical Skills & Stack</span>
              <CommandShortcut>#skills</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => goSection("contact")}>
              <Mail /> <span>Contact & Social Links</span>
              <CommandShortcut>#contact</CommandShortcut>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Flagship Projects">
            {projects.map((p) => (
              <CommandItem
                key={p.slug}
                onSelect={() => {
                  setOpen(false);
                  void navigate({ to: "/projects/$slug", params: { slug: p.slug } });
                }}
              >
                <FolderKanban />
                <span>
                  {p.index} · {p.title}
                </span>
                <CommandShortcut>{p.shortCategory}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Pages">
            <CommandItem onSelect={() => goRoute("/projects")}>
              <FolderKanban /> <span>All Projects</span>
              <CommandShortcut>/projects</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => goRoute("/achievements")}>
              <Award /> <span>Achievements & Hackathons</span>
              <CommandShortcut>/achievements</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => goRoute("/coding")}>
              <Code2 /> <span>Coding Profiles, Skills & Certifications</span>
              <CommandShortcut>/coding</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => goRoute("/academics")}>
              <GraduationCap /> <span>Academics & Education</span>
              <CommandShortcut>/academics</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => goRoute("/resume")}>
              <FileDown /> <span>Resume Summary & Viewer</span>
              <CommandShortcut>/resume</CommandShortcut>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Quick Actions">
            <CommandItem
              onSelect={() => {
                setOpen(false);
                requestReplay();
                if (window.location.pathname !== "/") {
                  void navigate({ to: "/" });
                }
              }}
            >
              <Sparkles />
              <span>Replay 3D Portal (BK — Beyond the Interface)</span>
            </CommandItem>
            <CommandItem
              onSelect={() => {
                setOpen(false);
                onToggleTheme();
              }}
            >
              {isLight ? <Moon /> : <Sun />}
              <span>Switch to {isLight ? "Dark" : "Light"} Theme</span>
            </CommandItem>
            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.open(profile.resumeUrl, "_blank", "noopener,noreferrer");
              }}
            >
              <FileDown /> <span>Open Resume PDF</span>
            </CommandItem>
            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.open(profile.links.github, "_blank", "noopener,noreferrer");
              }}
            >
              <Github /> <span>Open GitHub (@bharathkumar3251)</span>
            </CommandItem>
            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.open(profile.links.linkedin, "_blank", "noopener,noreferrer");
              }}
            >
              <Linkedin /> <span>Open LinkedIn Profile</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
