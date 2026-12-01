import gsap from "gsap";
import { Cpu, FolderKanban, Layers, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandMark } from "@/components/site/BrandMark";
import type { UniverseMode } from "./NeuralUniverseCanvas";

const INIT_COMMANDS = [
  "INITIALIZING NEURAL SYSTEM",
  "RECONSTRUCTING DIGITAL IDENTITY",
  "LOADING INTELLIGENCE MODULES",
  "CONNECTION ESTABLISHED",
] as const;

const HOLOGRAPHIC_MODULES = [
  {
    id: "ai",
    code: "01 // AI",
    title: "Artificial Intelligence",
    detail: "YOLO11 · OpenCV · Predictive Risk",
    icon: Cpu,
    posClass: "lg:left-7 lg:top-[18%] xl:left-14",
    accent: "text-cyan-300 border-cyan-400/25",
  },
  {
    id: "se",
    code: "02 // ENG",
    title: "Software Engineering",
    detail: "React · TypeScript · FastAPI · Spring Boot",
    icon: Layers,
    posClass: "lg:right-7 lg:top-[18%] xl:right-14",
    accent: "text-indigo-300 border-indigo-400/25",
  },
  {
    id: "inn",
    code: "03 // LAB",
    title: "Innovation",
    detail: "Creatathon Winner · 2× Hackathon Finalist",
    icon: Sparkles,
    posClass: "lg:left-7 lg:top-[44%] xl:left-14",
    accent: "text-violet-300 border-violet-400/25",
  },
  {
    id: "proj",
    code: "04 // SYS",
    title: "Projects",
    detail: "HydroVision AI · SmartPort AI · NalamCamp",
    icon: FolderKanban,
    posClass: "lg:right-7 lg:top-[44%] xl:right-14",
    accent: "text-sky-300 border-sky-400/25",
  },
] as const;

const NAME_LETTERS = "BHARATH KUMAR S".split("");

export function BeyondTheInterfaceHUD({
  mode,
  setMode,
  isCompact,
  reducedMotion,
  pointerRef,
  onCompleteTransition,
}: {
  mode: UniverseMode;
  setMode: (next: UniverseMode) => void;
  isCompact: boolean;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  onCompleteTransition: (targetSection?: string) => void;
}) {
  const [cmdIndex, setCmdIndex] = useState(0);

  const backdropRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);
  const scanBeamRef = useRef<HTMLDivElement>(null);
  const glitchLineRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const holoRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const gatewayRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Phase 1: System Initialization -> Phase 2/3 Formation & Ready
  useEffect(() => {
    if (mode !== "init") return;

    if (reducedMotion) {
      setCmdIndex(INIT_COMMANDS.length - 1);
      setMode("ready");
      return;
    }

    const ctx = gsap.context(() => {
      if (pulseRef.current) {
        gsap.fromTo(
          pulseRef.current,
          { scale: 0.08, opacity: 0.95 },
          { scale: 3.6, opacity: 0, duration: 1.45, ease: "power2.out" },
        );
      }
      if (scanBeamRef.current) {
        gsap.fromTo(
          scanBeamRef.current,
          { yPercent: -100, opacity: 0.65 },
          { yPercent: 600, duration: 2.1, ease: "power1.inOut", repeat: 1 },
        );
      }
    }, hudRef);

    const timers: number[] = [];
    INIT_COMMANDS.forEach((_, idx) => {
      const t = window.setTimeout(() => {
        setCmdIndex(idx);
        if (glitchLineRef.current) {
          gsap.fromTo(
            glitchLineRef.current,
            { opacity: 0.75, scaleX: 0.3 },
            { opacity: 0, scaleX: 1.2, duration: 0.2, ease: "power2.out" },
          );
        }
      }, idx * 500);
      timers.push(t);
    });

    const formTimer = window.setTimeout(() => setMode("forming"), 1700);
    const readyTimer = window.setTimeout(() => setMode("ready"), 2350);
    timers.push(formTimer, readyTimer);

    return () => {
      ctx.revert();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [mode, reducedMotion, setMode]);

  // Phase 3: Cinematic Identity Reveal + Floating Holographic Cards
  useEffect(() => {
    if (mode !== "ready" || reducedMotion) return;

    const ctx = gsap.context(() => {
      const letters = letterRefs.current.filter((el): el is HTMLSpanElement => el !== null);
      gsap.fromTo(
        letters,
        { yPercent: 120, opacity: 0, filter: "blur(8px)" },
        {
          yPercent: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.8,
          stagger: 0.03,
          ease: "power4.out",
        },
      );

      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { letterSpacing: "0.24em" },
          { letterSpacing: "0.1em", duration: 1.15, ease: "power3.out" },
        );
      }

      if (subtitleRef.current) {
        gsap.fromTo(
          subtitleRef.current,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, delay: 0.35, ease: "power3.out" },
        );
      }

      const holos = holoRefs.current.filter((el): el is HTMLButtonElement => el !== null);
      gsap.fromTo(
        holos,
        { y: 18, opacity: 0, scale: 0.94 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.1,
          delay: 0.38,
          ease: "power3.out",
        },
      );

      // Subtle continuous independent floating on holographic panels
      holos.forEach((panel, idx) => {
        gsap.to(panel, {
          y: idx % 2 === 0 ? -7 : 7,
          duration: 2.8 + idx * 0.35,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 0.9 + idx * 0.2,
        });
      });

      if (gatewayRef.current) {
        gsap.fromTo(
          gatewayRef.current,
          { y: 18, opacity: 0, scale: 0.94 },
          { y: 0, opacity: 1, scale: 1, duration: 0.7, delay: 0.48, ease: "back.out(1.4)" },
        );
      }
    }, hudRef);

    return () => ctx.revert();
  }, [mode, reducedMotion]);

  // Mouse-responsive parallax on holographic panels
  useEffect(() => {
    if (reducedMotion || mode !== "ready") return;

    const handleMove = () => {
      const nx = pointerRef.current.x;
      const ny = pointerRef.current.y;
      holoRefs.current.forEach((panel, idx) => {
        if (!panel) return;
        const depth = idx % 2 === 0 ? 14 : -14;
        gsap.to(panel, {
          x: nx * depth,
          rotateY: nx * 3.5,
          rotateX: ny * 2.5,
          duration: 0.65,
          ease: "power2.out",
        });
      });
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [mode, reducedMotion, pointerRef]);

  // Magnetic cursor interaction on "EXPLORE MY UNIVERSE"
  useEffect(() => {
    if (mode !== "ready" || reducedMotion || isCompact) return;
    const btn = buttonRef.current;
    if (!btn) return;

    const xTo = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });

    const onWindowMove = (e: PointerEvent) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist < 170) {
        const strength = (1 - dist / 170) * 0.38;
        xTo(dx * strength);
        yTo(dy * strength);
      } else {
        xTo(0);
        yTo(0);
      }
    };

    window.addEventListener("pointermove", onWindowMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onWindowMove);
      xTo(0);
      yTo(0);
    };
  }, [mode, reducedMotion, isCompact]);

  const handleEnter = (targetSection?: string) => {
    if (mode === "transitioning" || mode === "hero") return;

    setMode("transitioning");

    if (reducedMotion) {
      onCompleteTransition(targetSection);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => onCompleteTransition(targetSection),
    });

    const holos = holoRefs.current.filter((el): el is HTMLButtonElement => el !== null);
    if (holos.length > 0) {
      tl.to(holos, { opacity: 0, scale: 1.08, duration: 0.4, stagger: 0.03, ease: "power2.in" }, 0);
    }

    if (gatewayRef.current) {
      tl.to(gatewayRef.current, { opacity: 0, y: 12, duration: 0.35, ease: "power2.in" }, 0);
    }

    if (headingRef.current) {
      tl.to(headingRef.current, { opacity: 0, y: -10, duration: 0.4, ease: "power2.in" }, 0.05);
    }

    if (subtitleRef.current) {
      tl.to(subtitleRef.current, { opacity: 0, duration: 0.3, ease: "power2.in" }, 0.05);
    }

    if (backdropRef.current) {
      tl.to(backdropRef.current, { opacity: 0, duration: 0.85, ease: "power2.inOut" }, 0.45);
    }
  };

  return (
    <>
      {/* Obsidian backdrop layer (sits behind the persistent 3D WebGL canvas at z-[71]) */}
      <div
        ref={backdropRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[70] bg-[#03050a]"
      >
        <div className="portal-grain absolute inset-0 opacity-[0.04]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(58% 52% at 50% 40%, rgba(0, 229, 255, 0.08), rgba(99, 102, 241, 0.05) 45%, rgba(3, 5, 10, 0.96) 100%)",
          }}
        />
        <div
          ref={scanBeamRef}
          className="absolute inset-x-0 top-0 h-20 opacity-0"
          style={{
            background:
              "linear-gradient(180deg, transparent, rgba(0,229,255,0.08), rgba(99,102,241,0.05), transparent)",
          }}
        />
        <div
          ref={pulseRef}
          className="absolute left-1/2 top-[40%] h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/60 opacity-0 shadow-[0_0_55px_rgba(0,229,255,0.3)]"
        />
      </div>

      {/* Single-viewport 100dvh HUD overlay (z-[72], above the 3D sphere at z-[71]) */}
      <div
        ref={hudRef}
        role="region"
        aria-label="BK — Beyond the Interface Entry Experience"
        className="pointer-events-none fixed inset-0 z-[72] flex h-[100dvh] flex-col justify-between overflow-hidden px-5 py-5 text-zinc-100 select-none sm:px-8 sm:py-6"
      >
        {/* Top HUD Bar (clean — no clutter coordinates or code snippets) */}
        <div className="flex shrink-0 items-center justify-between">
          <div className="flex items-center gap-3">
            <BrandMark className="h-8 w-8 text-zinc-100" />
            <p className="font-mono text-[11px] tracking-[0.2em] text-cyan-300 uppercase">
              BK — Beyond the Interface
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleEnter()}
            aria-label="Skip 3D intro and enter portfolio"
            className="pointer-events-auto rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-zinc-300 uppercase backdrop-blur-md transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
          >
            Skip Intro →
          </button>
        </div>

        {/* Upper-Center 3D Sphere Stage (dedicated space so sphere never collides with name/CTA) */}
        <div className="relative min-h-0 flex-1">
          {mode === "init" && (
            <div className="absolute inset-0 flex items-center justify-center px-4">
              <div className="relative w-full max-w-md rounded-2xl border border-cyan-400/20 bg-[#070b14]/88 p-6 font-mono backdrop-blur-xl">
                <div
                  ref={glitchLineRef}
                  aria-hidden
                  className="absolute inset-x-4 top-1/2 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0"
                />
                <div className="flex items-center justify-between text-[10px] tracking-widest text-zinc-500 uppercase">
                  <span>SYS_BOOT // BK-OS</span>
                  <span className="text-cyan-400">ACTIVE</span>
                </div>
                <ul className="mt-4 grid gap-2.5 text-xs sm:text-sm">
                  {INIT_COMMANDS.map((cmd, idx) => {
                    const done = idx < cmdIndex;
                    const current = idx === cmdIndex;
                    const visible = idx <= cmdIndex;
                    return (
                      <li
                        key={cmd}
                        className={`flex items-center gap-2.5 transition-opacity duration-300 ${
                          visible ? "opacity-100" : "opacity-20"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            current
                              ? "animate-pulse bg-cyan-400"
                              : done
                                ? "bg-indigo-400"
                                : "bg-zinc-700"
                          }`}
                        />
                        <span className={current ? "text-cyan-300" : "text-zinc-300"}>
                          &gt; {cmd}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          )}

          {/* 4 Floating Holographic Panels (upper/middle flanks, clear of bottom CTA) */}
          {mode !== "init" &&
            HOLOGRAPHIC_MODULES.map((mod, idx) => {
              const Icon = mod.icon;
              const target =
                mod.id === "proj" ? "projects" : mod.id === "inn" ? "achievements" : "skills";
              return (
                <button
                  key={mod.id}
                  ref={(el) => {
                    holoRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => handleEnter(target)}
                  className={`pointer-events-auto absolute hidden w-60 rounded-2xl border bg-[#080d18]/65 p-3.5 text-left backdrop-blur-xl transition-colors hover:bg-[#0d1528]/85 lg:block ${mod.posClass} ${mod.accent}`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-wider uppercase">
                    <span>{mod.code}</span>
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <p className="mt-1.5 font-display text-sm font-semibold text-zinc-100">
                    {mod.title}
                  </p>
                  <p className="mt-1 font-mono text-[11px] leading-snug text-zinc-400">
                    {mod.detail}
                  </p>
                </button>
              );
            })}
        </div>

        {/* Lower Identity & Prominent Explore Gateway (zero overlap with 3D sphere) */}
        {mode !== "init" && (
          <div className="shrink-0 pb-1 text-center sm:pb-2">
            <h1
              ref={headingRef}
              aria-label="Bharath Kumar S"
              className="flex flex-wrap justify-center overflow-hidden font-display text-3xl font-bold tracking-[0.1em] uppercase sm:text-5xl lg:text-[3.35rem]"
            >
              {NAME_LETTERS.map((char, idx) => (
                <span key={idx} className="inline-block overflow-hidden">
                  <span
                    ref={(el) => {
                      letterRefs.current[idx] = el;
                    }}
                    className="inline-block bg-gradient-to-b from-white via-zinc-100 to-cyan-200/90 bg-clip-text text-transparent"
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                </span>
              ))}
            </h1>

            <p
              ref={subtitleRef}
              className="mt-2 font-mono text-[11px] tracking-[0.2em] text-cyan-300/95 uppercase sm:text-xs"
            >
              AI &amp; Data Science | Full Stack Developer
            </p>

            {/* Prominent Magnetic Explore Gateway */}
            <div ref={gatewayRef} className="pointer-events-auto mt-5 flex flex-col items-center">
              <div className="relative flex items-center justify-center">
                <svg
                  aria-hidden
                  viewBox="0 0 280 112"
                  fill="none"
                  className="pointer-events-none absolute -inset-x-7 -inset-y-4 h-[calc(100%+2rem)] w-[calc(100%+3.5rem)] opacity-80"
                >
                  <ellipse
                    cx="140"
                    cy="56"
                    rx="132"
                    ry="44"
                    stroke="rgba(0,229,255,0.34)"
                    strokeWidth="1"
                    strokeDasharray="6 8"
                    className="origin-center animate-[spin_18s_linear_infinite]"
                  />
                  <ellipse
                    cx="140"
                    cy="56"
                    rx="122"
                    ry="38"
                    stroke="rgba(167,139,250,0.3)"
                    strokeWidth="1"
                    strokeDasharray="3 9"
                    className="origin-center animate-[spin_14s_linear_infinite_reverse]"
                  />
                </svg>

                <button
                  ref={buttonRef}
                  type="button"
                  onClick={() => handleEnter()}
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-cyan-300/60 bg-gradient-to-r from-[#0b192e]/95 via-[#101c38]/95 to-[#151738]/95 px-8 py-3.5 font-display text-xs font-semibold tracking-[0.22em] text-white uppercase shadow-[0_0_40px_rgba(0,229,255,0.24)] backdrop-blur-xl transition-all hover:border-cyan-200 hover:shadow-[0_0_52px_rgba(0,229,255,0.38)] sm:px-10 sm:py-4 sm:text-sm"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                  />
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#00e5ff]" />
                  <span>EXPLORE MY UNIVERSE</span>
                </button>
              </div>

              <p className="mt-3.5 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-emerald-300/90 uppercase">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                SYSTEM ONLINE — READY TO EXPLORE
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
