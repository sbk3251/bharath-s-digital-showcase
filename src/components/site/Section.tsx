import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function Section({
  eyebrow,
  indexLabel,
  title,
  description,
  action,
  children,
  className,
  id,
}: {
  eyebrow?: string;
  indexLabel?: string;
  title?: string;
  description?: string;
  action?: ReactNode;
  children?: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("relative py-16 sm:py-24", className)}>
      <div className="container-page">
        {(eyebrow || title || description) && (
          <Reveal className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              {(indexLabel || eyebrow) && (
                <div className="flex items-center gap-3">
                  {indexLabel && (
                    <span className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-primary">
                      {indexLabel}
                    </span>
                  )}
                  {eyebrow && <p className="text-eyebrow">{eyebrow}</p>}
                </div>
              )}
              {title && (
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
                  {title}
                </h2>
              )}
              {description && (
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {description}
                </p>
              )}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

export function PageHeader({
  eyebrow,
  indexLabel,
  title,
  description,
  children,
}: {
  eyebrow: string;
  indexLabel?: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-border pt-24 pb-16 sm:pt-32 sm:pb-20">
      <div
        aria-hidden
        className="neural-grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_20%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div className="container-page relative">
        <Reveal className="max-w-3xl">
          <div className="flex items-center gap-3">
            {indexLabel && (
              <span className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-primary">
                {indexLabel}
              </span>
            )}
            <p className="text-eyebrow">{eyebrow}</p>
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
          {children && <div className="mt-7">{children}</div>}
        </Reveal>
      </div>
    </header>
  );
}
