import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { BrandMark } from "./BrandMark";

type NodePoint = {
  x: number;
  y: number;
  z: number;
  ox: number;
  oy: number;
  oz: number;
  radius: number;
  kind: "core" | "bk" | "outer";
  color: "cyan" | "indigo" | "violet";
};

type Edge = [number, number];

type SignalPulse = {
  edgeIndex: number;
  t: number;
  speed: number;
};

// Coordinates forming a subtle "BK" constellation inside the neural sphere
const BK_POINTS: [number, number, number][] = [
  // B vertical & loops
  [-0.44, -0.34, 0.16],
  [-0.44, 0.0, 0.2],
  [-0.44, 0.34, 0.16],
  [-0.22, -0.34, 0.24],
  [-0.14, -0.17, 0.28],
  [-0.24, 0.0, 0.24],
  [-0.12, 0.17, 0.28],
  [-0.22, 0.34, 0.24],
  // K vertical & diagonals
  [0.14, -0.34, 0.2],
  [0.14, 0.0, 0.24],
  [0.14, 0.34, 0.2],
  [0.42, -0.34, 0.16],
  [0.42, 0.34, 0.16],
];

const BK_EDGES: Edge[] = [
  [0, 1],
  [1, 2],
  [0, 3],
  [3, 4],
  [4, 5],
  [5, 1],
  [5, 6],
  [6, 7],
  [7, 2],
  [8, 9],
  [9, 10],
  [9, 11],
  [9, 12],
];

function StaticNeuralFallback({ photo }: { photo: string | null }) {
  return (
    <div className="relative flex aspect-square w-full max-w-[440px] items-center justify-center">
      <svg
        viewBox="0 0 420 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-label="BK Neural Identity constellation"
      >
        <defs>
          <radialGradient id="neural-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.16" />
            <stop offset="60%" stopColor="var(--indigo)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="210" cy="210" r="190" fill="url(#neural-aura)" />
        <circle
          cx="210"
          cy="210"
          r="164"
          className="stroke-border"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle cx="210" cy="210" r="120" className="stroke-border" strokeWidth="1" />
        <ellipse
          cx="210"
          cy="210"
          rx="164"
          ry="64"
          transform="rotate(-24 210 210)"
          stroke="var(--primary)"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="164"
          ry="64"
          transform="rotate(28 210 210)"
          stroke="var(--violet)"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        {/* Outer synaptic nodes */}
        {[
          [92, 118, "var(--primary)"],
          [322, 110, "var(--violet)"],
          [348, 232, "var(--indigo)"],
          [294, 332, "var(--primary)"],
          [116, 316, "var(--violet)"],
          [68, 224, "var(--indigo)"],
        ].map(([cx, cy, color], idx) => (
          <g key={idx}>
            <line
              x1="210"
              y1="210"
              x2={String(cx)}
              y2={String(cy)}
              stroke={String(color)}
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <circle cx={String(cx)} cy={String(cy)} r="4" fill={String(color)} />
          </g>
        ))}
      </svg>
      <div className="glass-panel absolute flex h-28 w-28 flex-col items-center justify-center rounded-2xl p-3">
        {photo ? (
          <img
            src={photo}
            alt="Bharath Kumar S"
            className="h-full w-full rounded-xl object-cover"
          />
        ) : (
          <BrandMark className="h-14 w-14 text-foreground" />
        )}
      </div>
    </div>
  );
}

export function NeuralCanvas({ photo }: { photo: string | null }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();
  const [useStatic, setUseStatic] = useState(true);

  useEffect(() => {
    if (prefersReduced) {
      setUseStatic(true);
      return;
    }
    const isDesktop = window.innerWidth >= 768;
    const cores = navigator.hardwareConcurrency ?? 4;
    setUseStatic(!(isDesktop && cores > 2));
  }, [prefersReduced]);

  useEffect(() => {
    if (useStatic) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 460;
    let height = 460;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || 460;
      height = rect.height || 460;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Build nodes: BK constellation + Fibonacci sphere shell
    const nodes: NodePoint[] = [];
    for (const [x, y, z] of BK_POINTS) {
      nodes.push({
        x,
        y,
        z,
        ox: x,
        oy: y,
        oz: z,
        radius: 3.1,
        kind: "bk",
        color: "cyan",
      });
    }

    const shellCount = 42;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < shellCount; i++) {
      const y = 1 - (i / (shellCount - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * rAtY * 0.92;
      const z = Math.sin(theta) * rAtY * 0.92;
      const colors: NodePoint["color"][] = ["cyan", "indigo", "violet"];
      nodes.push({
        x,
        y: y * 0.92,
        z,
        ox: x,
        oy: y * 0.92,
        oz: z,
        radius: 2 + (i % 3) * 0.55,
        kind: i % 5 === 0 ? "core" : "outer",
        color: colors[i % 3] ?? "cyan",
      });
    }

    const edges: Edge[] = [...BK_EDGES];
    for (let i = BK_POINTS.length; i < nodes.length; i++) {
      const a = nodes[i];
      if (!a) continue;
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        if (!b) continue;
        const dist = Math.hypot(a.ox - b.ox, a.oy - b.oy, a.oz - b.oz);
        if (dist < 0.64) edges.push([i, j]);
      }
      // Connect a few outer nodes to BK constellation anchors
      if (i % 4 === 0) {
        edges.push([i, i % BK_POINTS.length]);
      }
    }

    const pulses: SignalPulse[] = Array.from({ length: 14 }, (_, idx) => ({
      edgeIndex: (idx * 7) % Math.max(edges.length, 1),
      t: (idx * 0.17) % 1,
      speed: 0.005 + (idx % 4) * 0.0018,
    }));

    let targetRotX = 0.08;
    let targetRotY = 0;
    let currentRotX = 0.08;
    let currentRotY = 0;
    let autoAngle = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / (rect.width || 1) - 0.5;
      const ny = (e.clientY - rect.top) / (rect.height || 1) - 0.5;
      targetRotY = nx * 0.55;
      targetRotX = -ny * 0.42;
    };

    const handlePointerLeave = () => {
      targetRotX = 0.08;
      targetRotY = 0;
    };

    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("resize", resize);

    const getPalette = () => {
      const isLight = document.documentElement.classList.contains("light");
      return isLight
        ? {
            cyan: "2, 132, 199",
            indigo: "79, 70, 229",
            violet: "124, 58, 237",
            ring: "rgba(15, 23, 42, 0.12)",
          }
        : {
            cyan: "0, 229, 255",
            indigo: "99, 102, 241",
            violet: "167, 139, 250",
            ring: "rgba(148, 163, 184, 0.16)",
          };
    };

    const render = () => {
      autoAngle += 0.0032;
      currentRotX += (targetRotX - currentRotX) * 0.05;
      currentRotY += (targetRotY - currentRotY) * 0.05;

      const palette = getPalette();
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.min(width, height) * 0.41;

      // Subtle architectural outer orbit ring
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.06, 0, Math.PI * 2);
      ctx.strokeStyle = palette.ring;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      const sinX = Math.sin(currentRotX);
      const cosX = Math.cos(currentRotX);
      const sinY = Math.sin(currentRotY + Math.sin(autoAngle * 0.6) * 0.25);
      const cosY = Math.cos(currentRotY + Math.sin(autoAngle * 0.6) * 0.25);

      const projected = nodes.map((n, index) => {
        // Gentle orbital sway for shell nodes; BK nodes stay crisp and legible
        const sway = n.kind === "bk" ? 0 : Math.sin(autoAngle * 1.5 + index) * 0.025;
        const px = n.ox + sway;
        const py = n.oy + sway * 0.5;
        const pz = n.oz;

        // Rotate Y then X
        const rx = px * cosY - pz * sinY;
        const rz1 = px * sinY + pz * cosY;
        const ry = py * cosX - rz1 * sinX;
        const rz = py * sinX + rz1 * cosX;

        const perspective = 2.6 / (2.6 - rz);
        return {
          sx: cx + rx * scale * perspective,
          sy: cy + ry * scale * perspective,
          z: rz,
          perspective,
          node: n,
        };
      });

      // Draw edges
      for (let i = 0; i < edges.length; i++) {
        const pair = edges[i];
        if (!pair) continue;
        const a = projected[pair[0]];
        const b = projected[pair[1]];
        if (!a || !b) continue;
        const isBkEdge = a.node.kind === "bk" && b.node.kind === "bk";
        const depthAlpha = Math.max(0.08, Math.min(0.9, (a.z + b.z + 2) / 3.4));
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.strokeStyle = isBkEdge
          ? `rgba(${palette.cyan}, ${0.58 * depthAlpha})`
          : `rgba(${palette.indigo}, ${0.22 * depthAlpha})`;
        ctx.lineWidth = isBkEdge ? 1.85 : 0.9;
        ctx.stroke();
      }

      // Draw flowing neural signal pulses
      for (const pulse of pulses) {
        pulse.t += pulse.speed;
        if (pulse.t >= 1) {
          pulse.t = 0;
          pulse.edgeIndex = (pulse.edgeIndex + 5) % Math.max(edges.length, 1);
        }
        const pair = edges[pulse.edgeIndex];
        if (!pair) continue;
        const a = projected[pair[0]];
        const b = projected[pair[1]];
        if (!a || !b) continue;
        const px = a.sx + (b.sx - a.sx) * pulse.t;
        const py = a.sy + (b.sy - a.sy) * pulse.t;
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${palette.cyan}, 0.85)`;
        ctx.fill();
      }

      // Draw nodes sorted back-to-front
      const sorted = [...projected].sort((a, b) => a.z - b.z);
      for (const p of sorted) {
        const rgb = palette[p.node.color];
        const alpha = p.node.kind === "bk" ? 0.95 : Math.max(0.25, (p.z + 1.2) / 2.2);
        const r = p.node.radius * p.perspective;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.fill();

        if (p.node.kind === "bk") {
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, r * 2.1, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${palette.cyan}, 0.22)`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", resize);
    };
  }, [useStatic]);

  if (useStatic) {
    return <StaticNeuralFallback photo={photo} />;
  }

  return (
    <div className="relative flex aspect-square w-full max-w-[460px] items-center justify-center">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-6 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(0,229,255,0.16) 0%, rgba(99,102,241,0.12) 55%, transparent 78%)",
        }}
      />
      <canvas
        ref={canvasRef}
        className="relative z-10 h-full w-full cursor-crosshair"
        aria-label="Interactive BK Neural Intelligence Mesh"
      />
      {photo && (
        <div className="glass-panel absolute z-20 h-28 w-28 overflow-hidden rounded-2xl p-1.5">
          <img
            src={photo}
            alt="Bharath Kumar S"
            className="h-full w-full rounded-xl object-cover"
          />
        </div>
      )}
      <div className="pointer-events-none absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-full border border-border bg-surface-2/85 px-3 py-1 font-mono text-[10px] tracking-widest text-muted-foreground uppercase backdrop-blur-md">
        NEURAL MESH // BK-26
      </div>
    </div>
  );
}
