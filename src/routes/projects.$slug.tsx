import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  Award,
  Check,
  Copy,
  ExternalLink,
  Github,
  Layers,
  Maximize2,
  Palette,
  ShieldCheck,
  Terminal,
  Workflow,
} from "lucide-react";
import { getProject } from "@/data/projects";
import { profile } from "@/data/profile";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { ProjectBlueprintVisual } from "@/components/site/ProjectBlueprintVisual";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Project unavailable" }, { name: "robots", content: "noindex" }],
      };
    }
    const { project } = loaderData;
    return {
      meta: [
        { title: `${project.title} — Case Study | Bharath Kumar S` },
        { name: "description", content: project.description },
      ],
    };
  },
  notFoundComponent: ProjectNotFound,
  component: ProjectDetail,
});

function ProjectNotFound() {
  return (
    <div className="container-page pt-32 pb-24 text-center">
      <p className="text-eyebrow">PROJECT // 404</p>
      <h1 className="mt-3 text-3xl font-semibold">Project not found</h1>
      <p className="mt-3 text-sm text-muted-foreground">This case study doesn&apos;t exist.</p>
      <Link to="/projects" className="mt-6 inline-block text-sm text-primary hover:underline">
        Back to all projects
      </Link>
    </div>
  );
}

function ProjectDetail() {
  const { project } = Route.useLoaderData();
  const [activePortalId, setActivePortalId] = useState(project.portals?.[0]?.id ?? "authority");
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const activePortal =
    project.portals?.find((p) => p.id === activePortalId) ?? project.portals?.[0];
  const hasPortalCredentials = project.portals?.some((p) => Boolean(p.email)) ?? false;

  const handleCopy = (label: string, commands: string[]) => {
    void navigator.clipboard.writeText(commands.join("\n"));
    setCopiedCmd(label);
    setTimeout(() => setCopiedCmd(null), 1600);
  };

  return (
    <>
      {/* Header */}
      <header className="relative overflow-hidden border-b border-border pt-24 pb-14 sm:pt-32">
        <div
          aria-hidden
          className="neural-grid-bg pointer-events-none absolute inset-0 opacity-60"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />

        <div className="container-page relative grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All projects
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="rounded-md border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-xs text-primary">
                PROJECT {project.index}
              </span>
              <span className="font-mono text-xs text-muted-foreground">{project.contextTag}</span>
            </div>

            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight uppercase sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-2 text-lg font-medium text-primary">{project.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {project.overview}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Visit {project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.certificateUrl && (
                <a
                  href={project.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-violet/40"
                >
                  <Award className="h-3.5 w-3.5 text-violet" /> Internship Certificate
                </a>
              )}
              <a
                href={project.githubUrl ?? profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40"
              >
                <Github className="h-3.5 w-3.5 text-primary" />{" "}
                {project.githubUrl ? "Source Code" : "GitHub Profile"}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            {project.showcaseImage ? (
              <div className="surface-card group relative overflow-hidden p-2">
                <img
                  src={project.showcaseImage}
                  alt={`${project.title} platform showcase`}
                  className="aspect-[16/10] w-full rounded-xl object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: project.showcaseImage!,
                      title: `${project.title} — Platform Showcase`,
                    })
                  }
                  aria-label="Expand showcase visual"
                  className="glass-panel absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] text-foreground transition-colors hover:border-primary/50"
                >
                  <Maximize2 className="h-3 w-3 text-primary" /> Expand
                </button>
              </div>
            ) : (
              <ProjectBlueprintVisual theme={project.visualTheme} />
            )}
          </Reveal>
        </div>
      </header>

      {/* Problem & Solution */}
      <Section indexLabel="01 // CONTEXT" eyebrow="Framing" title="Problem & System Approach">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="surface-card h-full p-6">
              <p className="text-eyebrow">Challenge</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {project.problem}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="surface-card h-full p-6">
              <p className="text-eyebrow">System Solution</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {project.solution}
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Government Visual Identity (when present) */}
      {project.visualIdentity && (
        <Section
          indexLabel="02 // DESIGN SYSTEM"
          eyebrow="Visual Standards"
          title={project.visualIdentity.title}
          description={project.visualIdentity.subtitle}
          className="border-t border-border bg-surface/40"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.visualIdentity.tokens.map((token, idx) => (
              <Reveal key={token.hex} delay={idx * 0.03}>
                <div className="surface-card flex h-full flex-col justify-between p-4">
                  <div className="flex items-center gap-3">
                    <span
                      className="h-10 w-10 shrink-0 rounded-xl border border-border shadow-inner"
                      style={{ backgroundColor: token.hex }}
                    />
                    <div>
                      <p className="text-sm font-semibold">{token.name}</p>
                      <p className="font-mono text-xs text-primary">{token.hex}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{token.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Primary RBAC Portals (when present) */}
      {project.portals && project.portals.length > 0 && (
        <Section
          indexLabel="03 // RBAC PORTALS"
          eyebrow="Role-Based Access"
          title={`${project.portals.length} Operational Portals`}
          description={
            project.demoCredentialsNote ??
            "Tailored workflows across governance, operations, verification, and field execution."
          }
          className="border-t border-border"
        >
          <div className="mb-6 flex flex-wrap gap-2">
            {project.portals.map((portal) => (
              <button
                key={portal.id}
                type="button"
                onClick={() => setActivePortalId(portal.id)}
                className={cn(
                  "rounded-full border px-4 py-2 font-mono text-xs transition-colors",
                  activePortal?.id === portal.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface-2 text-muted-foreground hover:text-foreground",
                )}
              >
                {portal.title}
              </button>
            ))}
          </div>

          {activePortal && (
            <div className="surface-card grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-[11px] text-primary">
                    <ShieldCheck className="h-3.5 w-3.5" /> {activePortal.badge}
                  </span>
                  {activePortal.route && (
                    <span className="rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-[11px] text-indigo">
                      {activePortal.route}
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold">{activePortal.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {activePortal.summary}
                </p>

                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {activePortal.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2 text-sm text-foreground/90">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                {activePortal.email && (
                  <div className="mt-6 flex flex-wrap gap-3 rounded-xl border border-border bg-surface-2/70 p-3.5 font-mono text-xs">
                    <span>
                      <strong className="text-primary">Email:</strong> {activePortal.email}
                    </span>
                    {activePortal.password && (
                      <span>
                        <strong className="text-indigo">Password:</strong> {activePortal.password}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="grid max-h-[340px] gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-1">
                {project.portals.map((portal) => (
                  <button
                    key={portal.id}
                    type="button"
                    onClick={() => setActivePortalId(portal.id)}
                    className={cn(
                      "rounded-xl border p-3.5 text-left transition-colors",
                      portal.id === activePortal.id
                        ? "border-primary/50 bg-primary/8"
                        : "border-border bg-surface-2/60 hover:border-primary/30",
                    )}
                  >
                    <p className="font-mono text-[10px] text-primary">{portal.badge}</p>
                    <p className="mt-1 text-sm font-semibold text-foreground">{portal.title}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {hasPortalCredentials && (
            <div className="surface-card mt-6 overflow-hidden">
              <div className="border-b border-border bg-surface-2/70 px-5 py-3">
                <p className="font-mono text-xs text-primary">
                  DEMONSTRATION ACCOUNTS // UNIVERSAL PASSWORD: Admin@123
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-border font-mono text-[11px] text-muted-foreground uppercase">
                      <th className="px-5 py-3">Role</th>
                      <th className="px-5 py-3">Email</th>
                      <th className="px-5 py-3">Password</th>
                      <th className="px-5 py-3">Primary Portal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {project.portals.map((portal) => (
                      <tr key={portal.id} className="hover:bg-surface-2/40">
                        <td className="px-5 py-3 font-medium text-foreground">{portal.title}</td>
                        <td className="px-5 py-3 font-mono text-primary">{portal.email}</td>
                        <td className="px-5 py-3 font-mono text-muted-foreground">
                          {portal.password}
                        </td>
                        <td className="px-5 py-3 font-mono text-indigo">{portal.route}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </Section>
      )}

      {/* Complete Operational Loop & Workflow Diagram */}
      {(project.operationalLoop || project.workflowImage) && (
        <Section
          indexLabel="04 // WORKFLOW"
          eyebrow="End-to-End Lifecycle"
          title="Complete Operational Loop"
          description="Step-by-step operational lifecycle and system workflow architecture."
          className="border-t border-border bg-surface/40"
        >
          {project.operationalLoop && (
            <div className="mb-8 grid gap-2.5 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
              {project.operationalLoop.map((step, idx) => (
                <Reveal key={step} delay={idx * 0.02}>
                  <div className="surface-card flex h-full flex-col justify-between p-3.5">
                    <span className="font-mono text-[10px] text-primary">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-2 font-mono text-[11px] font-medium leading-snug text-foreground">
                      {step}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-12">
            {project.workflowImage && (
              <Reveal className="lg:col-span-7">
                <div className="surface-card overflow-hidden p-3">
                  <div className="mb-3 flex items-center justify-between px-1">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-primary">
                      <Workflow className="h-3.5 w-3.5" /> System Workflow Architecture Diagram
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          src: project.workflowImage!,
                          title: `${project.title} — 14-Stage Workflow & RBAC Portals`,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-[11px] text-foreground transition-colors hover:border-primary/40"
                    >
                      <Maximize2 className="h-3 w-3 text-primary" /> Zoom
                    </button>
                  </div>
                  <img
                    src={project.workflowImage}
                    alt={`${project.title} 14-step operational workflow diagram`}
                    loading="lazy"
                    className="w-full rounded-xl border border-border bg-white object-contain"
                  />
                </div>
              </Reveal>
            )}

            <Reveal
              delay={0.08}
              className={project.workflowImage ? "lg:col-span-5" : "lg:col-span-12"}
            >
              <ProjectBlueprintVisual theme={project.visualTheme} />
            </Reveal>
          </div>
        </Section>
      )}

      {/* Features */}
      <Section
        indexLabel="05 // CAPABILITIES"
        eyebrow="Platform Capabilities"
        title="Key Functionalities"
        className="border-t border-border"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {project.features.map((feat, idx) => (
            <Reveal key={feat} delay={idx * 0.03}>
              <div className="surface-card flex h-full items-start gap-3 p-5">
                <span className="mt-0.5 rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-primary">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-sm font-medium text-foreground">{feat}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Architecture & Stack */}
      <Section
        indexLabel="06 // STACK"
        eyebrow="Architecture & Technologies"
        title="System Layers & Full Stack"
        className="border-t border-border bg-surface/40"
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {project.architectureNodes.map((node, idx) => (
            <Reveal key={node.layer} delay={idx * 0.05}>
              <div className="surface-card h-full p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-primary">{node.layer}</span>
                  <Layers className="h-4 w-4 text-indigo" />
                </div>
                <p className="mt-3 font-display text-lg font-semibold">{node.tech}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{node.role}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {project.technologies.map((group) => (
            <div key={group.group} className="surface-card p-5">
              <p className="flex items-center gap-2 font-mono text-xs text-primary">
                <Palette className="h-3.5 w-3.5" /> {group.group}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {(project.architectureDiagram || project.directoryTree) && (
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {project.architectureDiagram && (
              <Reveal>
                <div className="surface-card h-full overflow-hidden">
                  <div className="border-b border-border bg-surface-2/80 px-5 py-3 font-mono text-xs text-primary">
                    SYSTEM ARCHITECTURE TOPOLOGY
                  </div>
                  <pre className="overflow-x-auto p-5 font-mono text-[11px] leading-relaxed text-foreground">
                    <code>{project.architectureDiagram}</code>
                  </pre>
                </div>
              </Reveal>
            )}
            {project.directoryTree && (
              <Reveal delay={0.06}>
                <div className="surface-card h-full overflow-hidden">
                  <div className="border-b border-border bg-surface-2/80 px-5 py-3 font-mono text-xs text-indigo">
                    REPOSITORY STRUCTURE
                  </div>
                  <pre className="max-h-[380px] overflow-auto p-5 font-mono text-[11px] leading-relaxed text-muted-foreground">
                    <code>{project.directoryTree}</code>
                  </pre>
                </div>
              </Reveal>
            )}
          </div>
        )}

        {project.evaluationHighlights && project.evaluationHighlights.length > 0 && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.evaluationHighlights.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.04}>
                <div className="surface-card h-full p-5">
                  <p className="font-mono text-xs text-primary">{item.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        {(project.umaiLoop ||
          project.algorithms ||
          project.surveyInputs ||
          project.comparisonRows ||
          project.impactAreas) && (
          <div className="mt-10 grid gap-6">
            {project.umaiLoop && (
              <Reveal>
                <div className="surface-card p-6">
                  <p className="text-eyebrow">
                    UMAI — Uncertainty Management for Automated Intelligence
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    AI maps every parcel; UMAI evaluates confidence, topology quality, boundary
                    consistency, and terrain validation to route only uncertain parcels for human
                    verification.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {project.umaiLoop.map((stage, i) => (
                      <div key={stage} className="flex items-center gap-2">
                        <span className="rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 font-mono text-xs font-medium text-primary">
                          {stage}
                        </span>
                        {i < project.umaiLoop!.length - 1 && (
                          <span className="font-mono text-xs text-muted-foreground">→</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {(project.algorithms || project.surveyInputs) && (
              <div className="grid gap-6 lg:grid-cols-2">
                {project.algorithms && (
                  <Reveal>
                    <div className="surface-card h-full overflow-hidden">
                      <div className="border-b border-border bg-surface-2/80 px-5 py-3 font-mono text-xs text-primary">
                        ALGORITHMS &amp; PIPELINE METHODS
                      </div>
                      <div className="divide-y divide-border">
                        {project.algorithms.map((alg) => (
                          <div
                            key={alg.name}
                            className="flex flex-col justify-between gap-1 px-5 py-3 sm:flex-row sm:items-center sm:gap-4"
                          >
                            <span className="font-mono text-xs font-medium text-foreground">
                              {alg.name}
                            </span>
                            <span className="text-xs text-muted-foreground sm:text-right">
                              {alg.purpose}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                )}

                {project.surveyInputs && (
                  <Reveal delay={0.05}>
                    <div className="surface-card h-full overflow-hidden">
                      <div className="border-b border-border bg-surface-2/80 px-5 py-3 font-mono text-xs text-indigo">
                        SUPPORTED SURVEY INPUTS
                      </div>
                      <div className="divide-y divide-border">
                        {project.surveyInputs.map((inp) => (
                          <div
                            key={inp.dataset}
                            className="flex items-center justify-between gap-4 px-5 py-3"
                          >
                            <span className="text-xs font-medium text-foreground">
                              {inp.dataset}
                            </span>
                            <span className="rounded-md border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] text-primary">
                              {inp.format}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                )}
              </div>
            )}

            {project.comparisonRows && (
              <Reveal>
                <div className="surface-card overflow-hidden">
                  <div className="border-b border-border bg-surface-2/80 px-5 py-3 font-mono text-xs text-primary">
                    EXISTING SOLUTIONS VS {project.title.toUpperCase()}
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-border font-mono text-[11px] text-muted-foreground uppercase">
                          <th className="px-5 py-3">Capability</th>
                          <th className="px-5 py-3">Existing Solutions</th>
                          <th className="px-5 py-3 text-primary">Pixel2Parcel</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {project.comparisonRows.map((row) => (
                          <tr key={row.capability} className="hover:bg-surface-2/40">
                            <td className="px-5 py-3 font-medium text-foreground">
                              {row.capability}
                            </td>
                            <td className="px-5 py-3 font-mono text-muted-foreground">
                              {row.existing}
                            </td>
                            <td className="px-5 py-3 font-mono text-primary">{row.pixel2parcel}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </Reveal>
            )}

            {(project.impactAreas || project.futureScope) && (
              <div className="grid gap-6 lg:grid-cols-2">
                {project.impactAreas && (
                  <Reveal>
                    <div className="surface-card h-full p-6">
                      <p className="text-eyebrow">Expected Impact</p>
                      <div className="mt-4 grid gap-3">
                        {project.impactAreas.map((imp) => (
                          <div
                            key={imp.area}
                            className="rounded-xl border border-border bg-surface-2/60 p-3.5"
                          >
                            <p className="font-mono text-xs text-primary">{imp.area}</p>
                            <p className="mt-1 text-sm text-muted-foreground">{imp.impact}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                )}

                {project.futureScope && (
                  <Reveal delay={0.05}>
                    <div className="surface-card h-full p-6">
                      <p className="text-eyebrow">Future Roadmap</p>
                      <ul className="mt-4 grid gap-2.5">
                        {project.futureScope.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-foreground/90"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                )}
              </div>
            )}
          </div>
        )}
      </Section>

      {/* Local Setup Guide (when present) */}
      {project.localSetup && project.localSetup.length > 0 && (
        <Section
          indexLabel="07 // LOCAL RUN"
          eyebrow="Developer Quickstart"
          title="Running Locally"
          className="border-t border-border"
        >
          <div className="grid gap-6 lg:grid-cols-2">
            {project.localSetup.map((block) => (
              <Reveal key={block.label}>
                <div className="surface-card h-full overflow-hidden">
                  <div className="flex items-center justify-between border-b border-border bg-surface-2/80 px-5 py-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-primary">
                      <Terminal className="h-3.5 w-3.5" /> {block.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(block.label, block.commands)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {copiedCmd === block.label ? (
                        <>
                          <Check className="h-3 w-3 text-primary" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" /> Copy
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-foreground">
                    <code>{block.commands.join("\n")}</code>
                  </pre>
                  {block.note && (
                    <p className="border-t border-border px-5 py-3 font-mono text-xs text-primary">
                      {block.note}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Lightbox Modal */}
      <Dialog open={lightbox !== null} onOpenChange={(open) => !open && setLightbox(null)}>
        <DialogContent className="max-w-5xl border-border bg-surface p-4 sm:p-6">
          <DialogTitle className="font-mono text-xs text-primary">
            {lightbox?.title ?? "Visual Preview"}
          </DialogTitle>
          {lightbox && (
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="mt-2 max-h-[80vh] w-full rounded-xl border border-border bg-white object-contain"
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
