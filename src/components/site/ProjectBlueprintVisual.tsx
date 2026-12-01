import { useState } from "react";
import type { ProjectVisualTheme } from "@/data/projects";
import { cn } from "@/lib/utils";

type HydroMode = "vision" | "gis" | "3d";

function HydroVisionPreview({ interactive }: { interactive: boolean }) {
  const [mode, setMode] = useState<HydroMode>("vision");

  return (
    <div className="relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface p-4">
      {/* Blueprint grid */}
      <div aria-hidden className="neural-grid-bg pointer-events-none absolute inset-0 opacity-75" />

      {/* Top telemetry header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[11px] text-primary">
          <span className="h-2 w-2 rounded-full bg-primary" />
          <span>HYDROVISION // DAM STRUCTURAL TELEMETRY</span>
        </div>
        {interactive && (
          <div className="flex rounded-full border border-border bg-surface-2/90 p-0.5 font-mono text-[10px]">
            {(
              [
                { id: "vision", label: "YOLO11" },
                { id: "gis", label: "PostGIS" },
                { id: "3d", label: "Three.js" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={cn(
                  "rounded-full px-2.5 py-0.5 transition-colors",
                  mode === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Structural blueprint SVG */}
      <svg
        viewBox="0 0 460 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 my-3 h-44 w-full"
        aria-label="HydroVision AI structural engineering blueprint preview"
      >
        {/* Horizon & datum rules */}
        <line x1="20" y1="184" x2="440" y2="184" stroke="var(--border)" strokeWidth="1" />
        <line
          x1="20"
          y1="52"
          x2="440"
          y2="52"
          stroke="var(--border)"
          strokeDasharray="3 4"
          strokeWidth="1"
        />

        {/* Dam wall geometry */}
        <path
          d="M52 184L108 56H348L406 184H52Z"
          fill="var(--surface-2)"
          fillOpacity="0.65"
          stroke="var(--primary)"
          strokeOpacity="0.45"
          strokeWidth="1.4"
        />

        {/* Structural mesh ribs */}
        {[140, 190, 240, 290, 340].map((x, idx) => (
          <line
            key={x}
            x1={x}
            y1="56"
            x2={x + (idx - 2) * 10}
            y2="184"
            stroke="var(--indigo)"
            strokeOpacity={mode === "3d" ? "0.65" : "0.24"}
            strokeWidth={mode === "3d" ? "1.4" : "1"}
          />
        ))}
        {[86, 118, 150].map((y) => (
          <line
            key={y}
            x1="82"
            y1={y}
            x2="376"
            y2={y}
            stroke="var(--indigo)"
            strokeOpacity={mode === "3d" ? "0.55" : "0.18"}
            strokeWidth="1"
          />
        ))}

        {/* Mode-specific technical overlay */}
        {mode === "vision" && (
          <g>
            {/* Crack polyline & YOLO detection boxes */}
            <path
              d="M172 92L186 112L179 132L193 152"
              stroke="var(--primary)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <rect
              x="160"
              y="84"
              width="48"
              height="76"
              rx="4"
              stroke="var(--primary)"
              strokeWidth="1.4"
              strokeDasharray="4 3"
            />
            <rect x="160" y="70" width="76" height="14" rx="3" fill="var(--primary)" />
            <text
              x="165"
              y="80"
              fill="var(--primary-foreground)"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              DEFECT_SCAN
            </text>

            <rect
              x="278"
              y="104"
              width="44"
              height="42"
              rx="4"
              stroke="var(--violet)"
              strokeWidth="1.4"
              strokeDasharray="4 3"
            />
            <circle cx="300" cy="125" r="3" fill="var(--violet)" />
          </g>
        )}

        {mode === "gis" && (
          <g>
            {/* Contour elevation & Leaflet geospatial pins */}
            <path
              d="M70 155C140 120 210 165 290 130C330 112 365 128 396 144"
              stroke="var(--primary)"
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />
            <path
              d="M84 128C154 96 226 135 304 102C340 88 366 96 388 108"
              stroke="var(--violet)"
              strokeWidth="1.2"
              strokeDasharray="3 4"
            />
            {[
              [178, 134],
              [274, 118],
              [332, 136],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle
                  cx={cx}
                  cy={cy}
                  r="11"
                  fill="var(--primary)"
                  fillOpacity="0.14"
                  stroke="var(--primary)"
                  strokeWidth="1"
                />
                <circle cx={cx} cy={cy} r="3.5" fill="var(--primary)" />
              </g>
            ))}
          </g>
        )}

        {mode === "3d" && (
          <g>
            {/* Isometric wireframe projection */}
            <polygon
              points="130,68 320,68 356,162 94,162"
              fill="none"
              stroke="var(--violet)"
              strokeWidth="1.4"
            />
            <polygon
              points="154,48 344,48 320,68 130,68"
              fill="var(--primary)"
              fillOpacity="0.1"
              stroke="var(--primary)"
              strokeWidth="1.2"
            />
            <line x1="344" y1="48" x2="380" y2="142" stroke="var(--violet)" strokeWidth="1.2" />
            <line x1="356" y1="162" x2="380" y2="142" stroke="var(--violet)" strokeWidth="1.2" />
          </g>
        )}

        {/* Dimension markers */}
        <text
          x="26"
          y="46"
          fill="var(--muted-foreground)"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
        >
          CREST ELEV // SECTOR A-01
        </text>
        <text
          x="306"
          y="199"
          fill="var(--muted-foreground)"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
        >
          VERIFICATION · RISK · PLAN
        </text>
      </svg>

      {/* Bottom pipeline bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 font-mono text-[10px] text-muted-foreground">
        <span>PIPELINE: OpenCV → YOLO11 → PostGIS</span>
        <span className="text-primary">LAYER: {mode.toUpperCase()}</span>
      </div>
    </div>
  );
}

function SmartPortPreview() {
  return (
    <div className="relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface p-4">
      <div aria-hidden className="neural-dots-bg pointer-events-none absolute inset-0 opacity-75" />

      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-indigo">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-indigo" />
          SMARTPORT // CONGESTION MATRIX
        </span>
        <span className="text-muted-foreground">REST API FEED</span>
      </div>

      <svg
        viewBox="0 0 460 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 my-3 h-44 w-full"
        aria-label="SmartPort AI port congestion operations diagram"
      >
        {/* Radar arcs */}
        <circle
          cx="118"
          cy="112"
          r="76"
          stroke="var(--border)"
          strokeDasharray="4 4"
          strokeWidth="1"
        />
        <circle
          cx="118"
          cy="112"
          r="48"
          stroke="var(--indigo)"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <circle cx="118" cy="112" r="18" fill="var(--indigo)" fillOpacity="0.18" />
        <circle cx="118" cy="112" r="4" fill="var(--primary)" />

        {/* Inbound route lines */}
        <path
          d="M118 112L244 62M118 112L244 112M118 112L244 162"
          stroke="var(--primary)"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />

        {/* Berth terminal modules */}
        {[
          { y: 42, label: "TERMINAL_01", tag: "MONITORED", color: "var(--primary)" },
          { y: 92, label: "TERMINAL_02", tag: "CONGESTION", color: "var(--violet)" },
          { y: 142, label: "TERMINAL_03", tag: "ROUTED", color: "var(--indigo)" },
        ].map((item) => (
          <g key={item.label}>
            <rect
              x="244"
              y={item.y}
              width="184"
              height="38"
              rx="8"
              fill="var(--surface-2)"
              stroke="var(--border)"
              strokeWidth="1"
            />
            <circle cx="262" cy={item.y + 19} r="4" fill={item.color} />
            <text
              x="276"
              y={item.y + 16}
              fill="var(--foreground)"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              {item.label}
            </text>
            <text
              x="276"
              y={item.y + 29}
              fill="var(--muted-foreground)"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              STATUS // {item.tag}
            </text>
          </g>
        ))}
      </svg>

      <div className="relative z-10 flex items-center justify-between border-t border-border pt-3 font-mono text-[10px] text-muted-foreground">
        <span>STACK: React.js · Python · SQLite</span>
        <span className="text-indigo">OPS VISIBILITY</span>
      </div>
    </div>
  );
}

function NalamCampPreview() {
  return (
    <div className="relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface p-4">
      <div aria-hidden className="neural-grid-bg pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-violet">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-violet" />
          NALAMCAMP // TOKEN DISPATCH
        </span>
        <span className="text-muted-foreground">SWYNEX DEPLOYMENT</span>
      </div>

      <svg
        viewBox="0 0 460 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 my-3 h-44 w-full"
        aria-label="NalamCamp medical camp poster and token booking workflow"
      >
        {/* Camp poster card */}
        <rect
          x="26"
          y="30"
          width="168"
          height="158"
          rx="12"
          fill="var(--surface-2)"
          stroke="var(--violet)"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <rect
          x="42"
          y="48"
          width="136"
          height="58"
          rx="6"
          fill="var(--surface)"
          stroke="var(--border)"
        />
        <path
          d="M110 66V88M99 77H121"
          stroke="var(--primary)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <rect
          x="42"
          y="120"
          width="96"
          height="8"
          rx="4"
          fill="var(--foreground)"
          fillOpacity="0.24"
        />
        <rect
          x="42"
          y="136"
          width="124"
          height="6"
          rx="3"
          fill="var(--muted-foreground)"
          fillOpacity="0.28"
        />
        <rect
          x="42"
          y="156"
          width="84"
          height="18"
          rx="9"
          fill="var(--primary)"
          fillOpacity="0.22"
        />
        <text
          x="55"
          y="168"
          fill="var(--primary)"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
        >
          CAMP POSTER
        </text>

        {/* Flow arrow */}
        <path d="M204 108H246" stroke="var(--primary)" strokeWidth="1.6" strokeDasharray="4 3" />
        <polygon points="246,104 254,108 246,112" fill="var(--primary)" />

        {/* Spring Boot + MySQL token booking queue */}
        <rect
          x="262"
          y="38"
          width="170"
          height="142"
          rx="12"
          fill="var(--surface-2)"
          stroke="var(--border)"
          strokeWidth="1.2"
        />
        <text
          x="280"
          y="64"
          fill="var(--foreground)"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
        >
          TOKEN BOOKING API
        </text>
        {["POST /tokens", "Spring Boot Service", "MySQL Persistence"].map((step, idx) => (
          <g key={step}>
            <rect
              x="280"
              y={78 + idx * 30}
              width="134"
              height="22"
              rx="6"
              fill="var(--surface)"
              stroke="var(--border)"
            />
            <text
              x="290"
              y={92 + idx * 30}
              fill="var(--muted-foreground)"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {step}
            </text>
          </g>
        ))}
      </svg>

      <div className="relative z-10 flex items-center justify-between border-t border-border pt-3 font-mono text-[10px] text-muted-foreground">
        <span>STACK: JavaScript · Spring Boot · MySQL</span>
        <span className="text-violet">PRODUCTION</span>
      </div>
    </div>
  );
}

function PlacementPreview() {
  return (
    <div className="relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface p-4">
      <div aria-hidden className="neural-dots-bg pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-primary">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-primary" />
          HIREREADYAI // PLACEMENT ENGINE
        </span>
        <span className="text-muted-foreground">GEMINI AI + SUPABASE</span>
      </div>

      <svg
        viewBox="0 0 460 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 my-3 h-44 w-full"
        aria-label="HireReadyAI student and recruiter placement intelligence flow"
      >
        <rect
          x="22"
          y="30"
          width="126"
          height="158"
          rx="10"
          fill="var(--surface-2)"
          stroke="var(--primary)"
          strokeOpacity="0.4"
        />
        <text
          x="36"
          y="54"
          fill="var(--primary)"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
        >
          STUDENT
        </text>
        {["ATS Analysis", "Mock Interviews", "Coding + Aptitude", "Readiness Score"].map(
          (item, i) => (
            <g key={item}>
              <rect
                x="34"
                y={68 + i * 28}
                width="102"
                height="20"
                rx="5"
                fill="var(--surface)"
                stroke="var(--border)"
              />
              <text
                x="42"
                y={81 + i * 28}
                fill="var(--muted-foreground)"
                fontSize="8"
                fontFamily="JetBrains Mono, monospace"
              >
                {item}
              </text>
            </g>
          ),
        )}

        <path
          d="M148 109H182M278 109H312"
          stroke="var(--indigo)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />

        <rect
          x="182"
          y="46"
          width="96"
          height="126"
          rx="12"
          fill="var(--surface-2)"
          stroke="var(--indigo)"
          strokeOpacity="0.55"
        />
        <text
          x="196"
          y="72"
          fill="var(--foreground)"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
        >
          AI &amp; DATA
        </text>
        {["Gemini AI", "Supabase", "PostgreSQL"].map((layer, i) => (
          <g key={layer}>
            <rect
              x="192"
              y={84 + i * 26}
              width="76"
              height="20"
              rx="5"
              fill="var(--surface)"
              stroke="var(--border)"
            />
            <text
              x="200"
              y={97 + i * 26}
              fill="var(--primary)"
              fontSize="8"
              fontFamily="JetBrains Mono, monospace"
            >
              {layer}
            </text>
          </g>
        ))}

        <rect
          x="312"
          y="30"
          width="126"
          height="158"
          rx="10"
          fill="var(--surface-2)"
          stroke="var(--violet)"
          strokeOpacity="0.4"
        />
        <text
          x="326"
          y="54"
          fill="var(--violet)"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
        >
          RECRUITER
        </text>
        {["Post Roles", "AI Matching", "ATS Evaluate", "Shortlist"].map((item, i) => (
          <g key={item}>
            <rect
              x="324"
              y={68 + i * 28}
              width="102"
              height="20"
              rx="5"
              fill="var(--surface)"
              stroke="var(--border)"
            />
            <text
              x="332"
              y={81 + i * 28}
              fill="var(--muted-foreground)"
              fontSize="8"
              fontFamily="JetBrains Mono, monospace"
            >
              {item}
            </text>
          </g>
        ))}
      </svg>

      <div className="relative z-10 flex items-center justify-between border-t border-border pt-3 font-mono text-[10px] text-muted-foreground">
        <span>STACK: React · TypeScript · Gemini AI · Supabase</span>
        <span className="text-primary">DUAL PORTAL</span>
      </div>
    </div>
  );
}

function CadastralPreview() {
  return (
    <div className="relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface p-4">
      <div aria-hidden className="neural-grid-bg pointer-events-none absolute inset-0 opacity-65" />

      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-primary">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-primary" />
          PIXEL2PARCEL // UMAI CADASTRAL GIS
        </span>
        <span className="text-muted-foreground">U-Net++ · PostGIS</span>
      </div>

      <svg
        viewBox="0 0 460 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 my-3 h-44 w-full"
        aria-label="Pixel2Parcel urban parcel polygon extraction and UMAI verification diagram"
      >
        {/* Urban parcel grid */}
        <polygon
          points="42,52 158,42 172,118 54,132"
          fill="var(--primary)"
          fillOpacity="0.14"
          stroke="var(--primary)"
          strokeWidth="1.5"
        />
        <polygon
          points="158,42 268,48 258,128 172,118"
          fill="var(--indigo)"
          fillOpacity="0.14"
          stroke="var(--indigo)"
          strokeWidth="1.5"
        />
        <polygon
          points="54,132 172,118 184,186 48,184"
          fill="var(--violet)"
          fillOpacity="0.16"
          stroke="var(--violet)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <polygon
          points="172,118 258,128 266,184 184,186"
          fill="var(--surface-2)"
          fillOpacity="0.7"
          stroke="var(--border)"
          strokeWidth="1.2"
        />
        {/* Vertex nodes */}
        {[
          [42, 52],
          [158, 42],
          [172, 118],
          [54, 132],
          [268, 48],
          [258, 128],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="3.2" fill="var(--primary)" />
        ))}

        {/* UMAI panel */}
        <rect
          x="292"
          y="34"
          width="146"
          height="154"
          rx="10"
          fill="var(--surface-2)"
          stroke="var(--border)"
        />
        <text
          x="306"
          y="58"
          fill="var(--foreground)"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
        >
          UMAI VERIFIER
        </text>
        {["MAP -> DETECT", "VALIDATE TOPOLOGY", "EXPLAINABLE RISK", "GNSS -> LEARN"].map(
          (step, i) => (
            <g key={step}>
              <rect
                x="306"
                y={72 + i * 27}
                width="118"
                height="20"
                rx="5"
                fill="var(--surface)"
                stroke="var(--border)"
              />
              <text
                x="314"
                y={85 + i * 27}
                fill={i === 2 ? "var(--violet)" : "var(--primary)"}
                fontSize="8"
                fontFamily="JetBrains Mono, monospace"
              >
                {step}
              </text>
            </g>
          ),
        )}
      </svg>

      <div className="relative z-10 flex items-center justify-between border-t border-border pt-3 font-mono text-[10px] text-muted-foreground">
        <span>GIS: OpenLayers · CesiumJS · PostGIS</span>
        <span className="text-primary">GOVT + CITIZEN</span>
      </div>
    </div>
  );
}

function AgriculturePreview() {
  return (
    <div className="relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface p-4">
      <div aria-hidden className="neural-dots-bg pointer-events-none absolute inset-0 opacity-65" />

      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-primary">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-primary" />
          AGRIMATE // SMART FARMING OS
        </span>
        <span className="text-muted-foreground">EN / TAMIL · PWA</span>
      </div>

      <svg
        viewBox="0 0 460 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 my-3 h-44 w-full"
        aria-label="AgriMate smart farming architecture diagram"
      >
        {/* Farmer client modules */}
        {[
          { x: 24, y: 34, label: "CROP PRICES", sub: "State & District" },
          { x: 24, y: 88, label: "VOICE AI (EN/TA)", sub: "Speech Navigation" },
          { x: 24, y: 142, label: "SOIL & PEST AI", sub: "NPK & Disease" },
        ].map((card) => (
          <g key={card.label}>
            <rect
              x={card.x}
              y={card.y}
              width="142"
              height="42"
              rx="8"
              fill="var(--surface-2)"
              stroke="var(--primary)"
              strokeOpacity="0.35"
            />
            <text
              x={card.x + 12}
              y={card.y + 18}
              fill="var(--foreground)"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              {card.label}
            </text>
            <text
              x={card.x + 12}
              y={card.y + 32}
              fill="var(--muted-foreground)"
              fontSize="8"
              fontFamily="JetBrains Mono, monospace"
            >
              {card.sub}
            </text>
          </g>
        ))}

        {/* API links */}
        <path
          d="M166 55H216M166 109H216M166 163H216"
          stroke="var(--primary)"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />

        {/* Node HTTP + MongoDB + Offline */}
        <rect
          x="216"
          y="34"
          width="220"
          height="150"
          rx="12"
          fill="var(--surface-2)"
          stroke="var(--border)"
        />
        <text
          x="234"
          y="58"
          fill="var(--primary)"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
        >
          CORE NODE HTTP + OFFLINE SYNC
        </text>
        {[
          "Node.js HTTP Server (No Express)",
          "MongoDB (Crops · Schemes · Users)",
          "LocalStorage + SW Offline Cache",
          "20+ REST API Routes",
        ].map((row, idx) => (
          <g key={row}>
            <rect
              x="234"
              y={72 + idx * 26}
              width="184"
              height="20"
              rx="5"
              fill="var(--surface)"
              stroke="var(--border)"
            />
            <text
              x="244"
              y={85 + idx * 26}
              fill="var(--muted-foreground)"
              fontSize="8"
              fontFamily="JetBrains Mono, monospace"
            >
              {row}
            </text>
          </g>
        ))}
      </svg>

      <div className="relative z-10 flex items-center justify-between border-t border-border pt-3 font-mono text-[10px] text-muted-foreground">
        <span>STACK: HTML5 · CSS3 · Vanilla JS · Node.js · MongoDB</span>
        <span className="text-primary">OFFLINE-FIRST</span>
      </div>
    </div>
  );
}

type VisualView = "showcase" | "workflow" | "blueprint";

export function ProjectBlueprintVisual({
  theme,
  interactive = true,
  showcaseImage,
  workflowImage,
  title = "Project",
}: {
  theme: ProjectVisualTheme;
  interactive?: boolean;
  showcaseImage?: string | undefined;
  workflowImage?: string | undefined;
  title?: string | undefined;
}) {
  const [view, setView] = useState<VisualView>(showcaseImage ? "showcase" : "blueprint");

  const renderBlueprint = () => {
    if (theme === "blueprint") return <HydroVisionPreview interactive={interactive} />;
    if (theme === "maritime") return <SmartPortPreview />;
    if (theme === "placement") return <PlacementPreview />;
    if (theme === "cadastral") return <CadastralPreview />;
    if (theme === "agriculture") return <AgriculturePreview />;
    return <NalamCampPreview />;
  };

  if (!showcaseImage && !workflowImage) {
    return renderBlueprint();
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-primary">
          {view === "showcase"
            ? "PREVIEW // PLATFORM TEMPLATE"
            : view === "workflow"
              ? "PREVIEW // 14-STEP WORKFLOW"
              : "PREVIEW // TELEMETRY BLUEPRINT"}
        </span>
        <div className="flex rounded-full border border-border bg-surface-2 p-0.5 font-mono text-[10px]">
          {showcaseImage && (
            <button
              type="button"
              onClick={() => setView("showcase")}
              className={cn(
                "rounded-full px-2.5 py-0.5 transition-colors",
                view === "showcase"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Template
            </button>
          )}
          {workflowImage && (
            <button
              type="button"
              onClick={() => setView("workflow")}
              className={cn(
                "rounded-full px-2.5 py-0.5 transition-colors",
                view === "workflow"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Workflow
            </button>
          )}
          <button
            type="button"
            onClick={() => setView("blueprint")}
            className={cn(
              "rounded-full px-2.5 py-0.5 transition-colors",
              view === "blueprint"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Telemetry
          </button>
        </div>
      </div>

      {view === "showcase" && showcaseImage ? (
        <div className="overflow-hidden rounded-xl border border-border bg-surface">
          <img
            src={showcaseImage}
            alt={`${title} showcase template`}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
      ) : view === "workflow" && workflowImage ? (
        <div className="overflow-hidden rounded-xl border border-border bg-white p-2">
          <img
            src={workflowImage}
            alt={`${title} operational workflow diagram`}
            loading="lazy"
            className="aspect-[16/10] w-full object-contain"
          />
        </div>
      ) : (
        renderBlueprint()
      )}
    </div>
  );
}
