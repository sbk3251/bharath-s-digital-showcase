import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { FileDown, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { BrandMark } from "./BrandMark";
import { CommandPalette } from "./CommandPalette";
import { useExperience } from "@/components/portal/experience-context";

type NavItem =
  | { kind: "route"; to: "/" | "/projects" | "/achievements" | "/coding"; label: string }
  | { kind: "section"; sectionId: "experience" | "contact"; label: string };

const navItems: NavItem[] = [
  { kind: "route", to: "/", label: "Home" },
  { kind: "route", to: "/projects", label: "Projects" },
  { kind: "section", sectionId: "experience", label: "Experience" },
  { kind: "route", to: "/achievements", label: "Achievements" },
  { kind: "route", to: "/coding", label: "Skills" },
  { kind: "section", sectionId: "contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [isLight, setIsLight] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { hasEntered } = useExperience();
  const hideForIntro = location.pathname === "/" && !hasEntered;

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const stored = window.localStorage.getItem("theme");
    const light = stored === "light";
    setIsLight(light);
    document.documentElement.classList.toggle("light", light);
  }, []);

  const toggleTheme = () => {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.classList.toggle("light", next);
    window.localStorage.setItem("theme", next ? "light" : "dark");
  };

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection(null);
      return;
    }

    const targets = ["experience", "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) {
          setActiveSection(visible.target.id);
        } else if (window.scrollY < 260) {
          setActiveSection(null);
        }
      },
      { rootMargin: "-35% 0px -50% 0px" },
    );

    for (const el of targets) observer.observe(el);
    return () => observer.disconnect();
  }, [location.pathname]);

  const scrollToSection = (sectionId: string) => {
    setOpen(false);
    if (location.pathname === "/") {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    void navigate({ to: "/" }).then(() => {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
    });
  };

  const isNavActive = (item: NavItem) => {
    if (item.kind === "section") {
      return location.pathname === "/" && activeSection === item.sectionId;
    }
    if (item.to === "/") {
      return location.pathname === "/" && !activeSection;
    }
    return location.pathname.startsWith(item.to);
  };

  return (
    <header
      aria-hidden={hideForIntro}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-out",
        hideForIntro ? "pointer-events-none -translate-y-4 opacity-0" : "translate-y-0 opacity-100",
      )}
    >
      {/* Scroll progress indicator */}
      <motion.div
        aria-hidden
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-primary via-indigo to-violet"
      />

      <div className="container-page pt-3">
        <div className="glass-panel flex h-14 items-center justify-between gap-3 rounded-2xl px-3 sm:px-4">
          {/* Identity monogram */}
          <Link
            to="/"
            onClick={() => {
              setOpen(false);
              setActiveSection(null);
            }}
            className="flex items-center gap-2.5 rounded-xl pr-2 transition-opacity hover:opacity-90"
          >
            <BrandMark className="h-8 w-8 shrink-0" />
            <div className="hidden leading-none sm:block">
              <p className="font-display text-sm font-semibold tracking-tight">{profile.name}</p>
              <p className="mt-0.5 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                AI &amp; DS · SECE
              </p>
            </div>
          </Link>

          {/* Desktop floating nav */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => {
              const active = isNavActive(item);
              const baseClass = cn(
                "relative rounded-full px-3.5 py-1.5 text-sm transition-colors",
                active
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground",
              );

              if (item.kind === "section") {
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => scrollToSection(item.sectionId)}
                    className={baseClass}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full border border-primary/30 bg-primary/12"
                      />
                    )}
                    {item.label}
                  </button>
                );
              }

              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setActiveSection(null)}
                  className={baseClass}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-primary/30 bg-primary/12"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <CommandPalette isLight={isLight} onToggleTheme={toggleTheme} />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${isLight ? "dark" : "light"} theme`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/80 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <a
              href={profile.resumeUrl}
              download="Bharath_Kumar_S_Resume.pdf"
              className="hidden items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:inline-flex"
            >
              <FileDown className="h-3.5 w-3.5" /> Resume
            </a>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/80 text-foreground lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {open && (
          <nav
            aria-label="Mobile navigation"
            className="glass-panel mt-2 grid gap-1 rounded-2xl p-3 lg:hidden"
          >
            {navItems.map((item) => {
              const active = isNavActive(item);
              if (item.kind === "section") {
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => scrollToSection(item.sectionId)}
                    className={cn(
                      "rounded-xl px-3 py-2 text-left text-sm transition-colors",
                      active
                        ? "bg-primary/14 font-medium text-foreground"
                        : "text-muted-foreground hover:bg-surface-2 hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </button>
                );
              }
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => {
                    setOpen(false);
                    setActiveSection(null);
                  }}
                  className={cn(
                    "rounded-xl px-3 py-2 text-sm transition-colors",
                    active
                      ? "bg-primary/14 font-medium text-foreground"
                      : "text-muted-foreground hover:bg-surface-2 hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="my-1 border-t border-border" />

            <div className="grid grid-cols-2 gap-1.5">
              <Link
                to="/academics"
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-xs text-muted-foreground hover:bg-surface-2 hover:text-foreground"
              >
                Academics
              </Link>
              <Link
                to="/resume"
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-xs text-muted-foreground hover:bg-surface-2 hover:text-foreground"
              >
                Resume Page
              </Link>
            </div>

            <a
              href={profile.resumeUrl}
              download="Bharath_Kumar_S_Resume.pdf"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              <FileDown className="h-4 w-4" /> Download Resume
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
