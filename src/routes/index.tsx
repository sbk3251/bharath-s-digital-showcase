import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  ChevronDown,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
  Trophy,
} from "lucide-react";
import { internshipExperience, profile, verifiedStats } from "@/data/profile";
import { projects } from "@/data/projects";
import { achievements, participationTrack } from "@/data/achievements";
import { skillCategories } from "@/data/skills";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { NeuralCanvas } from "@/components/site/NeuralCanvas";
import { AnimatedCounter } from "@/components/site/AnimatedCounter";
import { ProjectBlueprintVisual } from "@/components/site/ProjectBlueprintVisual";
import { BeyondTheInterfaceHUD } from "@/components/portal/BeyondTheInterface";
import type { UniverseMode } from "@/components/portal/NeuralUniverseCanvas";
import { useExperience } from "@/components/portal/experience-context";
import { cn } from "@/lib/utils";

const LazyNeuralUniverseCanvas = lazy(() => import("@/components/portal/NeuralUniverseCanvas"));

function checkWebGL() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext && (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bharath Kumar S — AI & Data Science Student • Full Stack Developer" },
      {
        name: "description",
        content:
          "Interactive AI & Data Science portfolio of Bharath Kumar S — featuring HydroVision AI, SmartPort AI, SWYNEX Technologies internship, and hackathon achievements.",
      },
      {
        property: "og:title",
        content: "Bharath Kumar S — Neural Identity Portfolio",
      },
      {
        property: "og:description",
        content: "Building intelligent systems that solve real-world problems.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const prefersReduced = useReducedMotion();
  const [expandedProject, setExpandedProject] = useState<string | null>("hydrovision-ai");
  const { hasEntered, entryEpoch, replayRequested, completeEntry, requestReplay } = useExperience();

  const [universeMode, setUniverseMode] = useState<UniverseMode>(hasEntered ? "hero" : "init");
  const [clientReady, setClientReady] = useState(false);
  const [useWebGL, setUseWebGL] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [isDesktopHero, setIsDesktopHero] = useState(true);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setClientReady(true);
    const updateViewport = () => {
      setIsCompact(window.innerWidth < 768);
      setIsDesktopHero(window.innerWidth >= 1024);
    };
    updateViewport();
    setUseWebGL(!prefersReduced && checkWebGL());

    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener("resize", updateViewport);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("resize", updateViewport);
      window.removeEventListener("pointermove", onMove);
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (replayRequested) {
      window.scrollTo({ top: 0 });
      setUniverseMode("init");
    }
  }, [replayRequested]);

  const flagshipProjects = projects.filter((p) => p.tier === "flagship" && p.slug !== "nalamcamp");
  const internship = internshipExperience[0];

  const handlePortalEnter = (targetSection?: string) => {
    setUniverseMode("hero");
    completeEntry();
    if (targetSection) {
      window.setTimeout(() => {
        document.getElementById(targetSection)?.scrollIntoView({ behavior: "smooth" });
      }, 220);
    } else {
      window.scrollTo({ top: 0 });
    }
  };

  const showUnified3DSphere = clientReady && useWebGL && !profile.photo;

  return (
    <>
      {!hasEntered && (
        <BeyondTheInterfaceHUD
          mode={universeMode}
          setMode={setUniverseMode}
          isCompact={isCompact}
          reducedMotion={Boolean(prefersReduced)}
          pointerRef={pointerRef}
          onCompleteTransition={handlePortalEnter}
        />
      )}

      {/* 1. IMMERSIVE HERO SECTION */}
      <section
        id="hero"
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24 pb-10 sm:pt-28"
      >
        {/* Persistent 3D BK Neural Sphere (continuous from intro into Hero right slot) */}
        {showUnified3DSphere && (
          <div
            className={cn(
              hasEntered
                ? "pointer-events-auto absolute inset-0 z-[5]"
                : cn(
                    "pointer-events-auto fixed inset-0 z-[71] transition-opacity duration-700",
                    universeMode === "init" ? "opacity-30" : "opacity-100",
                  ),
            )}
          >
            <Suspense fallback={null}>
              <LazyNeuralUniverseCanvas
                mode={universeMode}
                isCompact={isCompact}
                isDesktopHero={isDesktopHero}
                pointerRef={pointerRef}
              />
            </Suspense>
          </div>
        )}

        {/* Architectural grid & controlled neural aura */}
        <div
          aria-hidden
          className="neural-grid-bg pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_55%_40%,#000_35%,transparent_100%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />

        <div
          key={entryEpoch}
          className="container-page pointer-events-none relative z-10 my-auto grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8"
        >
          <div className="pointer-events-auto relative z-10">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface-2/80 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span>{profile.college}</span>
                <span className="text-border">|</span>
                <span className="text-primary">{profile.academicDuration}</span>
              </div>
              <button
                type="button"
                onClick={requestReplay}
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 font-mono text-[11px] tracking-wider text-primary uppercase transition-colors hover:bg-primary/20"
              >
                <Sparkles className="h-3 w-3" /> 3D Portal
              </button>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="mt-6 font-display text-5xl font-bold tracking-tight uppercase sm:text-6xl lg:text-[4.6rem] lg:leading-[0.98]"
            >
              BHARATH <span className="text-gradient-neural">KUMAR S</span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-5 font-mono text-sm tracking-wide text-primary sm:text-base"
            >
              {profile.role}
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="mt-5 max-w-xl text-xl leading-snug font-normal text-foreground/90 sm:text-2xl"
            >
              &ldquo;{profile.tagline}&rdquo;
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Explore Projects <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={profile.resumeUrl}
                download="Bharath_Kumar_S_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2/85 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-surface-2"
              >
                <Download className="h-4 w-4 text-primary" /> Download Resume
              </a>
            </motion.div>

            {/* Direct social & contact row */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-7 flex flex-wrap items-center gap-2.5"
            >
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-2 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                <Github className="h-3.5 w-3.5 text-primary" /> GitHub
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-2 text-xs text-muted-foreground transition-colors hover:border-indigo/50 hover:text-foreground"
              >
                <Linkedin className="h-3.5 w-3.5 text-indigo" /> LinkedIn
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={profile.mailto}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-2 text-xs text-muted-foreground transition-colors hover:border-violet/50 hover:text-foreground"
              >
                <Mail className="h-3.5 w-3.5 text-violet" /> {profile.email}
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="pointer-events-none order-first flex items-center justify-center lg:order-none"
          >
            {showUnified3DSphere ? (
              <div className="relative flex h-[280px] w-full max-w-[440px] items-end justify-center pb-2 sm:h-[320px] lg:h-auto lg:aspect-square lg:pb-3">
                <div className="rounded-full border border-border bg-surface-2/75 px-3.5 py-1 font-mono text-[10px] tracking-widest text-muted-foreground uppercase backdrop-blur-md">
                  BK NEURAL CORE // DRAG TO ROTATE
                </div>
              </div>
            ) : (
              <div className="pointer-events-auto">
                <NeuralCanvas photo={profile.photo} />
              </div>
            )}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="container-page relative z-10 mt-8 flex items-center justify-between border-t border-border/70 pt-5">
          <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
            {profile.educationSummary}
          </p>
          <a
            href="#metrics"
            aria-label="Scroll to verified statistics"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-widest text-muted-foreground uppercase transition-colors hover:text-primary"
          >
            <span>Scroll to explore</span>
            {prefersReduced ? (
              <ChevronDown className="h-4 w-4 text-primary" />
            ) : (
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown className="h-4 w-4 text-primary" />
              </motion.span>
            )}
          </a>
        </div>
      </section>

      {/* 2. INTERACTIVE STATISTICS SHOWCASE */}
      <section
        id="metrics"
        className="relative border-y border-border bg-surface/40 py-14 sm:py-16"
      >
        <div className="container-page">
          <Reveal className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-primary">
                01 // TELEMETRY
              </span>
              <p className="text-eyebrow">Verified academic &amp; engineering metrics</p>
            </div>
            <Link
              to="/coding"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              Coding profiles &amp; certs <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {verifiedStats.map((stat, idx) => {
              const accentClass =
                stat.accent === "cyan"
                  ? "text-primary"
                  : stat.accent === "indigo"
                    ? "text-indigo"
                    : "text-violet";
              const barColor =
                stat.accent === "cyan"
                  ? "bg-primary"
                  : stat.accent === "indigo"
                    ? "bg-indigo"
                    : "bg-violet";
              return (
                <Reveal key={stat.id} delay={idx * 0.04}>
                  <div className="surface-card group relative flex h-full flex-col justify-between overflow-hidden p-5 transition-colors hover:border-primary/35">
                    <span className={cn("absolute inset-x-0 top-0 h-[2px] opacity-65", barColor)} />
                    <p
                      className={cn("font-display text-3xl font-bold tracking-tight", accentClass)}
                    >
                      {stat.numericValue !== undefined ? (
                        <AnimatedCounter
                          value={stat.numericValue}
                          suffix={stat.suffix ?? ""}
                          decimals={stat.id === "cgpa" ? 2 : 0}
                          fallback={stat.displayValue}
                        />
                      ) : (
                        stat.displayValue
                      )}
                    </p>
                    <div className="mt-4">
                      <p className="text-sm font-medium text-foreground">{stat.label}</p>
                      <p className="mt-1 font-mono text-[11px] leading-snug text-muted-foreground">
                        {stat.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FLAGSHIP PROJECTS — CINEMATIC PRODUCT SHOWCASE */}
      <Section
        id="projects"
        indexLabel="02 // PRODUCTS"
        eyebrow="Flagship Builds"
        title="Engineering AI & Full-Stack Products"
        description="Each project is built around a concrete real-world problem — combining computer vision, geospatial rendering, and full-stack architecture."
        action={
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/40"
          >
            All case studies <ArrowRight className="h-3.5 w-3.5 text-primary" />
          </Link>
        }
      >
        <div className="grid gap-10">
          {flagshipProjects.map((project, idx) => {
            const isExpanded = expandedProject === project.slug;
            const reversed = idx % 2 === 1;

            return (
              <Reveal key={project.slug} delay={idx * 0.06}>
                <article className="surface-card relative overflow-hidden p-6 sm:p-8">
                  <div
                    className={cn(
                      "grid items-center gap-8 lg:grid-cols-12",
                      reversed && "lg:[&>*:first-child]:order-2",
                    )}
                  >
                    {/* Visual product blueprint / showcase */}
                    <div className="lg:col-span-6">
                      <ProjectBlueprintVisual
                        theme={project.visualTheme}
                        showcaseImage={project.showcaseImage}
                        workflowImage={project.workflowImage}
                        title={project.title}
                      />
                    </div>

                    {/* Product narrative & controls */}
                    <div className="lg:col-span-6">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-md border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-xs text-primary">
                          PROJECT {project.index}
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-base font-medium text-primary/90">
                        {project.subtitle}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {project.description}
                      </p>

                      {/* Tech badges */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.allTech.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-border bg-surface-2/80 px-3 py-1 font-mono text-[11px] text-foreground/90"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Expandable technical details */}
                      <div className="mt-6 border-t border-border pt-4">
                        <button
                          type="button"
                          onClick={() => setExpandedProject(isExpanded ? null : project.slug)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-2 font-mono text-xs text-primary transition-opacity hover:opacity-80"
                        >
                          <Terminal className="h-3.5 w-3.5" />
                          <span>
                            {isExpanded
                              ? "Hide technical capabilities"
                              : "Inspect capabilities & architecture"}
                          </span>
                        </button>

                        {isExpanded && (
                          <div className="mt-4 grid gap-4 rounded-xl border border-border bg-surface-2/60 p-4">
                            <div>
                              <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                                Core Capabilities
                              </p>
                              <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                                {project.features.map((feat) => (
                                  <li
                                    key={feat}
                                    className="flex items-start gap-2 text-xs text-foreground/90"
                                  >
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                    <span>{feat}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="grid gap-2 border-t border-border pt-3 sm:grid-cols-3">
                              {project.architectureNodes.map((node) => (
                                <div key={node.layer} className="rounded-lg bg-surface/80 p-2.5">
                                  <p className="font-mono text-[10px] text-primary">{node.layer}</p>
                                  <p className="mt-1 text-xs font-medium">{node.tech}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Project actions */}
                      <div className="mt-6 flex flex-wrap gap-3">
                        <Link
                          to="/projects/$slug"
                          params={{ slug: project.slug }}
                          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                        >
                          Open Case Study <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40"
                          >
                            Live Website <ExternalLink className="h-3.5 w-3.5 text-primary" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* 4. INTERNSHIP & PRODUCTION EXPERIENCE */}
      {internship && (
        <Section
          id="experience"
          indexLabel="03 // EXPERIENCE"
          eyebrow="Internship"
          title="Production Full-Stack Engineering"
          description="Applied full-stack delivery building and deploying a patient-facing medical camp web application."
          className="border-y border-border bg-surface/40"
        >
          <Reveal>
            <div className="surface-card grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet/35 bg-violet/12 px-3 py-1 font-mono text-xs text-violet">
                    <Briefcase className="h-3.5 w-3.5" /> {internship.company}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {internship.period}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
                  {internship.role}
                </h3>
                <p className="mt-1 font-mono text-sm text-primary">
                  Deployed Product: {internship.productName}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {internship.summary}
                </p>

                <ul className="mt-5 grid gap-2">
                  {internship.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-foreground/90">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {internship.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-xs text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/projects/$slug"
                    params={{ slug: "nalamcamp" }}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Explore NalamCamp <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href="https://nalamcamp-intern.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40"
                  >
                    Visit NalamCamp <ExternalLink className="h-3.5 w-3.5 text-primary" />
                  </a>
                  <a
                    href={internship.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-violet/50"
                  >
                    <Award className="h-3.5 w-3.5 text-violet" /> Internship Certificate
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ProjectBlueprintVisual
                  theme="clinical"
                  interactive={false}
                  showcaseImage="/projects/nalamcamp/showcase.jpg"
                  workflowImage="/projects/nalamcamp/workflow.png"
                  title="NalamCamp"
                />
              </div>
            </div>
          </Reveal>
        </Section>
      )}

      {/* 5. ACHIEVEMENTS & HACKATHON TRACK */}
      <Section
        id="achievements"
        indexLabel="04 // RECOGNITION"
        eyebrow="Hackathons & Awards"
        title="Tested under 24–36 hour constraints"
        action={
          <Link
            to="/achievements"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/40"
          >
            Full achievements log <ArrowRight className="h-3.5 w-3.5 text-primary" />
          </Link>
        }
      >
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Podium column */}
          <div className="grid gap-4 lg:col-span-7">
            {achievements.map((a, idx) => (
              <Reveal key={a.id} delay={idx * 0.05}>
                <div className="surface-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium",
                          a.tier === "Winner"
                            ? "bg-primary/14 text-primary"
                            : "bg-indigo/14 text-indigo",
                        )}
                      >
                        <Trophy className="h-3 w-3" /> {a.position}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">{a.event}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold">{a.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{a.summary}</p>
                  </div>

                  {a.certificateUrl && (
                    <a
                      href={a.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-surface-2 px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      Certificate <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          {/* Participation & Competition Track */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="surface-card flex h-full flex-col justify-between p-6">
              <div>
                <p className="text-eyebrow">Competitive Track</p>
                <h3 className="mt-2 text-xl font-semibold">
                  National Hackathons &amp; Paper Presentations
                </h3>
                <ul className="mt-5 divide-y divide-border">
                  {participationTrack.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <span className="text-sm text-foreground">{item.name}</span>
                      <span className="shrink-0 rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] text-primary">
                        {item.highlight}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 border-t border-border pt-4">
                <Link
                  to="/academics"
                  className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  View academic record ({profile.cgpa} CGPA) <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 6. TECHNICAL SKILLS MATRIX */}
      <Section
        id="skills"
        indexLabel="05 // STACK"
        eyebrow="Technical Matrix"
        title="Languages, Frameworks & Core CS"
        description="Structured engineering capabilities across systems programming, AI/computer vision, geospatial visualization, and full-stack web delivery."
        className="border-t border-border bg-surface/40"
        action={
          <Link
            to="/coding"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/40"
          >
            Coding &amp; Certifications <ArrowRight className="h-3.5 w-3.5 text-primary" />
          </Link>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group, idx) => (
            <Reveal key={group.id} delay={idx * 0.04}>
              <div className="surface-card h-full p-6 transition-colors hover:border-primary/30">
                <p className="font-mono text-[11px] text-primary">{group.code}</p>
                <h3 className="mt-2 text-lg font-semibold">{group.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {group.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 7. CONTACT CTA SECTION */}
      <section
        id="contact"
        className="relative overflow-hidden border-t border-border py-20 sm:py-28"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="container-page relative">
          <Reveal>
            <div className="surface-card relative overflow-hidden p-8 sm:p-12">
              <div
                aria-hidden
                className="neural-dots-bg pointer-events-none absolute inset-0 opacity-45"
              />
              <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr]">
                <div>
                  <p className="text-eyebrow">06 // CONNECT</p>
                  <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                    Let&apos;s build intelligent products together.
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Open to AI/ML engineering internships, full-stack software roles, and
                    collaborative hackathon builds.
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <a
                    href={profile.mailto}
                    className="inline-flex items-center justify-between rounded-2xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Mail className="h-4 w-4" /> {profile.email}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={profile.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border bg-surface-2 px-4 py-3 text-xs font-medium text-foreground transition-colors hover:border-indigo/50"
                    >
                      <Linkedin className="h-4 w-4 text-indigo" /> LinkedIn
                    </a>
                    <a
                      href={profile.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border bg-surface-2 px-4 py-3 text-xs font-medium text-foreground transition-colors hover:border-primary/50"
                    >
                      <Github className="h-4 w-4 text-primary" /> GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
