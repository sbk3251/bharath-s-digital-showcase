export type ProjectCategory =
  | "Artificial Intelligence / Computer Vision / GIS"
  | "AI / Operational Intelligence"
  | "Full Stack Engineering"
  | "AI / Placement Intelligence";

export type ProjectVisualTheme =
  "blueprint" | "maritime" | "clinical" | "placement" | "cadastral" | "agriculture";

export type ProjectTier = "flagship" | "basic";

export type ColorToken = {
  name: string;
  hex: string;
  role: string;
};

export type PortalRole = {
  id: string;
  title: string;
  badge: string;
  summary: string;
  capabilities: string[];
  email?: string;
  password?: string;
  route?: string;
};

export type LocalSetupBlock = {
  label: string;
  commands: string[];
  note?: string;
};

export type Project = {
  index: string;
  tier: ProjectTier;
  title: string;
  slug: string;
  subtitle: string;
  category: ProjectCategory;
  shortCategory: string;
  visualTheme: ProjectVisualTheme;
  featured: boolean;
  contextTag: string;
  description: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: { group: string; items: string[] }[];
  allTech: string[];
  architectureNodes: { layer: string; tech: string; role: string }[];
  showcaseImage?: string;
  workflowImage?: string;
  architectureDiagram?: string;
  directoryTree?: string;
  evaluationHighlights?: { title: string; detail: string }[];
  demoCredentialsNote?: string;
  visualIdentity?: {
    title: string;
    subtitle: string;
    tokens: ColorToken[];
  };
  portals?: PortalRole[];
  operationalLoop?: string[];
  umaiLoop?: string[];
  algorithms?: { name: string; purpose: string }[];
  surveyInputs?: { dataset: string; format: string }[];
  comparisonRows?: { capability: string; existing: string; pixel2parcel: string }[];
  impactAreas?: { area: string; impact: string }[];
  researchReferences?: string[];
  futureScope?: string[];
  localSetup?: LocalSetupBlock[];
  liveUrl?: string;
  githubUrl?: string;
  certificateUrl?: string;
};

export const projectCategories = [
  "All",
  "Flagship",
  "Basic Projects",
  "AI & Computer Vision",
  "Full Stack & Platforms",
] as const;

export type ProjectFilter = (typeof projectCategories)[number];

export const projects: Project[] = [
  {
    index: "01",
    tier: "flagship",
    title: "HydroVision AI",
    slug: "hydrovision-ai",
    subtitle: "AI-Assisted Dam Inspection & Predictive Maintenance Decision Support System",
    category: "Artificial Intelligence / Computer Vision / GIS",
    shortCategory: "AI / Computer Vision / GIS",
    visualTheme: "blueprint",
    featured: true,
    contextTag: "Government Infrastructure Monitoring Platform",
    description:
      "Government-oriented infrastructure monitoring platform for large dams and hydroelectric projects using drone imagery, GPS data, AI defect detection, 3D Digital Twin, GIS visualization, risk engine, and ReportLab PDF reporting.",
    overview:
      "HydroVision AI is a government-oriented infrastructure monitoring platform for large dams and hydroelectric projects using drone imagery, GPS data, AI defect detection, 3D Digital Twin, GIS visualization, condition scoring, risk engine, predictive maintenance, and ReportLab PDF reporting.",
    problem:
      "Inspecting large dams and hydroelectric structures manually makes it difficult to validate drone imagery quality, localize structural defects across GPS coordinates, compare historical deterioration, and coordinate multi-role maintenance workflows.",
    solution:
      "Built a full end-to-end 14-stage operational platform combining YOLO11 defect detection, OpenCV measurement estimates, XGBoost deterioration trends, Three.js 3D Digital Twin rendering, Leaflet + PostGIS spatial mapping, RBAC portals, and automated ReportLab PDF reporting.",
    features: [
      "AI-based structural defect identification (YOLO11 & OpenCV)",
      "Human-in-the-loop defect verification & editing",
      "GPS & EXIF validation with PostGIS / Leaflet geographical mapping",
      "Three.js 3D Digital Twin visualization",
      "Historical inspection comparison & deterioration trends (XGBoost)",
      "Condition scoring & multi-factor risk assessment engine",
      "Predictive maintenance & work-order lifecycle management",
      "Automated ReportLab PDF inspection report generation",
    ],
    technologies: [
      {
        group: "Frontend",
        items: [
          "React 18",
          "TypeScript",
          "Vite",
          "Tailwind CSS",
          "Leaflet",
          "Three.js",
          "Lucide Icons",
          "Recharts",
        ],
      },
      {
        group: "Backend",
        items: ["Python", "FastAPI", "SQLAlchemy", "Pydantic v2", "JWT Auth", "ReportLab (PDF)"],
      },
      {
        group: "Database & Storage",
        items: [
          "PostgreSQL + PostGIS (Production)",
          "SQLite (Development Fallback)",
          "S3 / MinIO Object Storage",
        ],
      },
      {
        group: "AI & Computer Vision",
        items: [
          "YOLO11 (Defect Detection)",
          "OpenCV (Measurement Estimates)",
          "XGBoost (Deterioration Trend)",
        ],
      },
    ],
    allTech: [
      "React 18",
      "TypeScript",
      "Python",
      "FastAPI",
      "YOLO11",
      "OpenCV",
      "XGBoost",
      "PostgreSQL",
      "PostGIS",
      "SQLite",
      "Leaflet",
      "Three.js",
      "ReportLab",
      "MinIO / S3",
    ],
    architectureNodes: [
      {
        layer: "AI & Vision Engine",
        tech: "Python · YOLO11 · OpenCV · XGBoost",
        role: "Detects structural cracks, corrosion, and seepage, estimates measurements, and models deterioration trends.",
      },
      {
        layer: "Backend, Auth & Reporting",
        tech: "FastAPI · SQLAlchemy · Pydantic v2 · JWT · ReportLab",
        role: "Enforces 4-role RBAC portals, validates GPS/EXIF drone uploads, scores condition/risk, and exports PDF reports.",
      },
      {
        layer: "Spatial Store & 3D Digital Twin",
        tech: "PostGIS / SQLite · S3 / MinIO · Three.js · Leaflet",
        role: "Stores drone imagery and spatial defect coordinates, rendering interactive 2D GIS maps and 3D dam digital twins.",
      },
    ],
    showcaseImage: "/projects/hydrovision-ai/showcase.jpg",
    workflowImage: "/projects/hydrovision-ai/workflow.jpg",
    visualIdentity: {
      title: "Government Visual Identity",
      subtitle: "Built using official infrastructure monitoring standards",
      tokens: [
        { name: "Primary Navy", hex: "#12355B", role: "Primary authority header & navigation" },
        { name: "Government Blue", hex: "#1F4E79", role: "Interactive controls & portal accents" },
        { name: "Light Grey", hex: "#F4F6F8", role: "Structured dashboard canvas" },
        { name: "Dark Text", hex: "#1F2933", role: "High-legibility technical typography" },
        { name: "Safe Indicator", hex: "#2E7D32", role: "Compliant / nominal structural health" },
        { name: "Warning Indicator", hex: "#C98A00", role: "Moderate anomaly / scheduled watch" },
        {
          name: "Critical Indicator",
          hex: "#B3261E",
          role: "High-risk defect / urgent work order",
        },
      ],
    },
    portals: [
      {
        id: "authority",
        title: "Authority Portal",
        badge: "ROLE // AUTHORITY",
        summary:
          "Multi-dam safety overview, compliance tracking, risk matrix summary, and alerts feed.",
        capabilities: [
          "Multi-dam safety overview",
          "Compliance tracking",
          "Risk matrix summary",
          "Real-time alerts feed",
        ],
      },
      {
        id: "operator",
        title: "Dam Operator Portal",
        badge: "ROLE // DAM_OPERATOR",
        summary:
          "Assigned dam health monitoring, inspection schedule tracking, and defect overview.",
        capabilities: [
          "Assigned dam health monitoring",
          "Inspection schedule management",
          "Defect overview & status",
        ],
      },
      {
        id: "engineer",
        title: "Inspection Engineer Portal",
        badge: "ROLE // INSPECTION_ENGINEER",
        summary:
          "Drone dataset upload, quality validation, AI defect detection, human-in-the-loop verification, condition scoring, and PDF generation.",
        capabilities: [
          "Drone dataset upload & quality validation",
          "AI defect detection & human-in-the-loop editing",
          "Condition scoring & ReportLab PDF reports",
          "Reinspection approval",
        ],
      },
      {
        id: "maintenance",
        title: "Maintenance Manager Portal",
        badge: "ROLE // MAINTENANCE_MANAGER",
        summary:
          "Risk-based work order creation, repair team assignment, progress tracking, repair evidence, and reinspection requests.",
        capabilities: [
          "Risk-based work order creation",
          "Repair team assignment",
          "Progress tracking & repair evidence",
          "Reinspection requests",
        ],
      },
    ],
    operationalLoop: [
      "DRONE CAPTURE",
      "DATA UPLOAD",
      "DATA VALIDATION",
      "AI DETECTION",
      "ENGINEER VERIFICATION",
      "GEO-LOCATION",
      "3D DIGITAL TWIN",
      "HISTORICAL COMPARISON",
      "CONDITION ASSESSMENT",
      "RISK ASSESSMENT",
      "PREDICTIVE ANALYSIS",
      "MAINTENANCE",
      "REINSPECTION",
      "CLOSURE",
    ],
    localSetup: [
      {
        label: "Backend (FastAPI)",
        commands: [
          "cd backend",
          "python -m venv venv",
          ".\\venv\\Scripts\\activate",
          "pip install -r requirements.txt",
          "python -m app.main",
        ],
      },
      {
        label: "Frontend (Vite + React)",
        commands: ["cd frontend", "npm install", "npm run dev"],
        note: "Visit http://localhost:5173 in your browser.",
      },
    ],
    liveUrl: "https://hydrovissonai.vercel.app/",
  },
  {
    index: "02",
    tier: "flagship",
    title: "SmartPort AI",
    slug: "smartport-ai",
    subtitle: "AI Powered Port Congestion Prediction & Logistics Intelligence Platform",
    category: "AI / Operational Intelligence",
    shortCategory: "Smart Port OS / Logistics Intelligence",
    visualTheme: "maritime",
    featured: true,
    contextTag: "Enterprise Maritime Operating System · PSA Singapore",
    description:
      "Enterprise maritime logistics intelligence and smart port operating system orchestrating vessel arrival notices, AI document verification, customs clearance, berth assignments, yard cranes, warehouse intake, truck appointments, and intermodal delivery.",
    overview:
      "SmartPort AI is an enterprise-grade maritime logistics intelligence and smart port operating system. Centered on major container hubs (featuring PSA Singapore and the Singapore Strait), it orchestrates end-to-end maritime workflows across 23 dashboards, 10 operational RBAC roles, a 21-stage shipment lifecycle, and over 30 RESTful endpoints backed by FastAPI and SQLite.",
    problem:
      "Major container hubs coordinate vessel arrivals, customs risk checks, berth allocations, yard cranes, warehouse CFS intake, and truck gate appointments across disconnected teams—causing congestion blind spots and turnaround delays.",
    solution:
      "Built a self-contained smart port operating system with a React 19 + TanStack Router frontend (Recharts + Mapbox GL Singapore Strait tracking) and a Python FastAPI + SQLAlchemy + SQLite WAL backend featuring PBKDF2-SHA256 JWT auth, AI verification, and 10 pre-seeded role portals.",
    features: [
      "Vessel arrival notices & 21-stage shipment lifecycle",
      "AI-assisted maritime document verification & co-pilot",
      "Customs risk scoring & cargo clearance workflows",
      "PSA Singapore berth allocation (25 pre-seeded berths)",
      "Yard stacking, reefer & hazardous container operations",
      "Truck Appointment Scheduling (TAS) & E-Gate QR passes",
      "Warehouse CFS intake & storage dwell-time monitoring",
      "Mapbox GL Singapore Strait tracking & Recharts analytics",
    ],
    technologies: [
      {
        group: "Frontend (React 19 + TS)",
        items: [
          "React 19",
          "TypeScript",
          "TanStack Start",
          "TanStack Router",
          "TanStack React Query v5",
          "Tailwind CSS v4",
          "Radix UI",
          "Recharts",
          "Mapbox GL",
        ],
      },
      {
        group: "Backend (FastAPI)",
        items: [
          "Python",
          "FastAPI 0.115+",
          "SQLAlchemy 2.0+",
          "Pydantic v2",
          "PBKDF2-SHA256",
          "JWT Auth",
          "30+ REST Endpoints",
          "Swagger UI",
        ],
      },
      {
        group: "Database & Storage",
        items: ["SQLite 3 (WAL + FK)", "backend/data/smartport.db", "Local Document Storage"],
      },
      {
        group: "AI & Maritime Telemetry",
        items: [
          "ML Verification & Co-Pilot",
          "SHAP Feature Registry",
          "Singapore AIS / Weather / Throughput",
          "Tamper-Evident Audit Logs",
        ],
      },
    ],
    allTech: [
      "React 19",
      "TypeScript",
      "TanStack Router",
      "TanStack Query v5",
      "Python",
      "FastAPI",
      "SQLAlchemy 2.0",
      "Pydantic v2",
      "SQLite (WAL)",
      "JWT Auth",
      "Mapbox GL",
      "Recharts",
      "REST APIs",
    ],
    architectureNodes: [
      {
        layer: "SmartPort AI Frontend",
        tech: "React 19 · TanStack Router · Query v5 · Mapbox GL · Recharts",
        role: "23 file-based routes across 10 operational roles with real-time polling, optimistic updates, and Singapore Strait tracking.",
      },
      {
        layer: "Python FastAPI Backend",
        tech: "FastAPI 0.115+ · SQLAlchemy 2.0+ · Pydantic v2 · JWT Auth",
        role: "Exposes 30+ async REST endpoints for submissions, containers, berths, AI verification, audit trails, and Singapore maritime feeds.",
      },
      {
        layer: "SQLite Database Engine",
        tech: "SQLite 3 (WAL + Foreign Keys) · backend/data/smartport.db",
        role: "Self-contained native storage pre-seeded with 10 role accounts, 25 PSA Singapore berths, and container vessel manifests.",
      },
    ],
    showcaseImage: "/projects/smartport-ai/showcase.jpg",
    architectureDiagram: `                              +------------------------------------+
                              |       SmartPort AI Frontend        |
                              |   (React 19 / TanStack Router)     |
                              +-----------------+------------------+
                                                |
                                                | REST APIs / JWT Auth
                                                v
                              +------------------------------------+
                              |      Python FastAPI Backend        |
                              |    (FastAPI / SQLAlchemy ORM)      |
                              +-----------------+------------------+
                                                |
                                                | Native Storage & Queries
                                                v
                              +------------------------------------+
                              |     SQLite Database Engine         |
                              |    (backend/data/smartport.db)     |
                              +------------------------------------+`,
    directoryTree: `SMART/
├── backend/                       # Python FastAPI Backend
│   ├── app/
│   │   ├── config.py              # Configuration & environment settings
│   │   ├── database.py            # SQLite connection, sessionmaker, and Base
│   │   ├── models.py              # SQLAlchemy database models
│   │   ├── schemas.py             # Pydantic request and response schemas
│   │   ├── auth_utils.py          # Password hashing and JWT generation
│   │   ├── seed.py                # Database population (berths, users, shipments)
│   │   ├── main.py                # FastAPI application entrypoint & middleware
│   │   └── routers/               # auth, users, submissions, containers, berths,
│   │                              # documents, workflow, notifications, audit,
│   │                              # analytics, ai, public, db_shim
│   ├── data/smartport.db          # SQLite database file
│   ├── uploads/                   # Uploaded maritime documents
│   ├── requirements.txt
│   └── run_backend.py
├── database/smartport.db          # Standalone SQLite database file
├── frontend/                      # React 19 + TanStack Router app
│   └── src/
│       ├── components/            # UI, layout, charts, workflow boards
│       ├── hooks/                 # useOps, useAuth, useWorkflow
│       ├── integrations/          # SQLite + FastAPI isomorphic client adapter
│       ├── lib/                   # Roles, state machine, metrics, audit logger
│       ├── routes/                # 23 file-based routes for all 10 roles
│       └── styles.css             # Tailwind v4 OKLCH dark-navy tokens
├── run_project.bat                # 1-Click Windows launcher
├── run_project.ps1                # PowerShell launcher
├── run_backend.bat
└── run_frontend.bat`,
    portals: [
      {
        id: "super-admin",
        title: "Super Admin",
        badge: "ROLE 01 // GOVERNANCE",
        email: "admin@smartport.ai",
        password: "Admin@123",
        route: "/app/admin",
        summary: 'Full Governance & "View As" Mode across all 10 maritime portals and audit logs.',
        capabilities: [
          'Full system governance & "View As" role switching',
          "User management & role approvals",
          "Tamper-evident audit trail oversight",
        ],
      },
      {
        id: "port-authority",
        title: "Port Authority",
        badge: "ROLE 02 // VESSEL & BERTH",
        email: "port.authority@smartport.ai",
        password: "Admin@123 (or Port@123)",
        route: "/app/port-authority",
        summary: "Vessel queue management and PSA Singapore berth allocation control.",
        capabilities: [
          "Vessel Queue & Arrival Notices",
          "25 PSA Singapore Berth Assignments",
          "Singapore Strait AIS & Weather Feeds",
        ],
      },
      {
        id: "terminal-operator",
        title: "Terminal Operator",
        badge: "ROLE 03 // YARD & CRANES",
        email: "terminal.operator@smartport.ai",
        password: "Admin@123 (or Terminal@123)",
        route: "/app/terminal",
        summary: "Quay crane operations, yard stacking, reefer, and hazardous container handling.",
        capabilities: [
          "Quay crane operations & yard utilization",
          "Container stacking, reefer & hazmat tracking",
          "Terminal turnaround coordination",
        ],
      },
      {
        id: "shipping-company",
        title: "Shipping Company",
        badge: "ROLE 04 // CARRIER",
        email: "shipping.company@smartport.ai",
        password: "Admin@123 (or Ship@123)",
        route: "/app/shipping",
        summary: "Voyage manifests, vessel ETAs, and maritime document filings.",
        capabilities: [
          "Voyages & vessel ETA updates",
          "21-stage shipment submissions",
          "Maritime document uploads & tracking",
        ],
      },
      {
        id: "customs-officer",
        title: "Customs Officer",
        badge: "ROLE 05 // COMPLIANCE",
        email: "customs.officer@smartport.ai",
        password: "Admin@123 (or Customs@123)",
        route: "/app/customs",
        summary: "Cargo risk scoring, AI-assisted document inspection, and customs clearances.",
        capabilities: [
          "Risk scoring & cargo inspections",
          "AI-verified document review",
          "Customs release & compliance sign-off",
        ],
      },
      {
        id: "warehouse-manager",
        title: "Warehouse Manager",
        badge: "ROLE 06 // CFS & STORAGE",
        email: "warehouse.manager@smartport.ai",
        password: "Admin@123 (or Warehouse@123)",
        route: "/app/warehouse",
        summary: "Container Freight Station (CFS) intake and storage dwell-time tracking.",
        capabilities: [
          "CFS intake scheduling",
          "Storage dwell-time monitoring",
          "Inventory release readiness",
        ],
      },
      {
        id: "truck-operator",
        title: "Truck Operator",
        badge: "ROLE 07 // GATE & TAS",
        email: "truck.operator@smartport.ai",
        password: "Admin@123 (or Truck@123)",
        route: "/app/truck",
        summary: "Truck Appointment Scheduling (TAS) and digital E-Gate QR passes.",
        capabilities: [
          "Gate slot booking (TAS)",
          "E-Gate QR pass generation",
          "Pickup & dispatch verification",
        ],
      },
      {
        id: "logistics-manager",
        title: "Logistics Manager",
        badge: "ROLE 08 // INTERMODAL",
        email: "logistics.manager@smartport.ai",
        password: "Admin@123 (or Logistics@123)",
        route: "/app/logistics",
        summary: "Multimodal control tower and end-to-end SLA tracking.",
        capabilities: [
          "Multimodal control tower",
          "Intermodal delivery orchestration",
          "SLA milestone monitoring",
        ],
      },
      {
        id: "ai-admin",
        title: "AI Administrator",
        badge: "ROLE 09 // MLOPS",
        email: "ai.admin@smartport.ai",
        password: "Admin@123 (or Ai@123)",
        route: "/app/ai",
        summary: "Model registry, SHAP feature explanations, and prediction drift monitoring.",
        capabilities: [
          "Model registry & AI verification",
          "SHAP feature interpretability",
          "Model drift & inference telemetry",
        ],
      },
      {
        id: "data-analyst",
        title: "Data Analyst",
        badge: "ROLE 10 // ANALYTICS",
        email: "data.analyst@smartport.ai",
        password: "Admin@123 (or Analyst@123)",
        route: "/app/analytics",
        summary: "Macro container throughput, congestion trends, and vessel turnaround stats.",
        capabilities: [
          "Macro throughput & KPI breakdowns",
          "Turnaround & dwell-time distributions",
          "Recharts operational reporting",
        ],
      },
    ],
    demoCredentialsNote:
      "All 10 pre-seeded role accounts can be accessed using the universal demonstration password Admin@123.",
    evaluationHighlights: [
      {
        title: "Native SQLite Database",
        detail:
          "Pure SQLite 3 storage with WAL and foreign keys—no external database server required.",
      },
      {
        title: "FastAPI Backend (30+ Endpoints)",
        detail:
          "Fully asynchronous Python API typed with Pydantic v2 schemas and interactive Swagger UI at /docs.",
      },
      {
        title: "Offline & Self-Contained",
        detail:
          "Zero external Supabase dependency; runs completely locally with isomorphic client integration.",
      },
      {
        title: "23 Dashboards & 21-Stage Lifecycle",
        detail:
          "Preserved 21-stage shipment state machine, container tracking, and 10 RBAC role portals.",
      },
      {
        title: "Pre-Seeded Singapore Datasets",
        detail:
          "Includes active container vessels (Ever Given, CMA CGM Antoine, Maersk Mc-Kinney Moller, MSC Gulsun) and 25 PSA Singapore berths.",
      },
    ],
    localSetup: [
      {
        label: "Option A — 1-Click Quick Launch (Windows)",
        commands: ["run_project.bat", "# Or in PowerShell:", ".\\run_project.ps1"],
        note: "Launches FastAPI Backend at http://localhost:8000 (Swagger at /docs) and Frontend at http://localhost:3000.",
      },
      {
        label: "Option B — Manual Backend & Frontend",
        commands: [
          "# Terminal 1 (FastAPI Backend)",
          "cd backend",
          "pip install -r requirements.txt",
          "python run_backend.py",
          "",
          "# Terminal 2 (Frontend)",
          "cd frontend",
          "npm install",
          "npm run dev",
        ],
      },
    ],
  },
  {
    index: "03",
    tier: "flagship",
    title: "NalamCamp",
    slug: "nalamcamp",
    subtitle: "Tamil Nadu Approved Medical Camp Directory, Poster OCR & Token Booking",
    category: "Full Stack Engineering",
    shortCategory: "Internship Production Build",
    visualTheme: "clinical",
    featured: true,
    contextTag: "SWYNEX Technologies Internship · Live on Vercel + Render",
    description:
      "Helps residents in Tamil Nadu find approved medical camps, verify forwarded English/Tamil posters with Tesseract OCR, check counter hours and fees, and reserve service-wise tokens with row-locked MySQL concurrency.",
    overview:
      "NalamCamp helps residents in Tamil Nadu find approved medical camps, check the details on a forwarded poster, and reserve a token for a specific service counter. Before travelling, residents can check when their counter closes, whether walk-ins are allowed, what the visit costs, and what they need to bring.",
    problem:
      "Residents receiving forwarded medical camp posters lack a trusted way to verify camp details against approved records, check service-counter rules before travelling, or reserve tokens without double-booking races.",
    solution:
      "Built and deployed a Java 17 + Spring Boot + MySQL platform with organizer/reviewer approval workflows, bilingual English/Tamil Tesseract OCR poster verification, row-level MySQL counter locking, idempotent booking retries, and staff attendance check-in.",
    features: [
      "Organizer camp & service-counter creation (eye, dental, general)",
      "Reviewer approval workflow before public directory listing",
      "Area, date & service search with counter hours, fees & instructions",
      "English & Tamil poster check via Tesseract OCR (eng + tam)",
      "Discrepancy flagging & manual review fallback (Unable to confirm)",
      "Last-token MySQL row locking preventing double-booking races",
      "Idempotent frontend request keys for safe booking retries",
      "Cancellation capacity release & duplicate check-in detection",
    ],
    technologies: [
      { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "Vercel API Routing"] },
      {
        group: "Backend & Staff Auth",
        items: [
          "Java 17",
          "Spring Boot",
          "Spring MVC",
          "Session Login",
          "Role Checks",
          "Encoded Passwords",
        ],
      },
      { group: "Database & ORM", items: ["MySQL", "Spring Data JPA", "Hibernate"] },
      {
        group: "OCR, Testing & Deploy",
        items: [
          "Tesseract OCR (eng + tam)",
          "Maven Wrapper",
          "Spring Boot Integration Tests",
          "Docker",
          "Render",
          "Vercel",
        ],
      },
    ],
    allTech: [
      "Java 17",
      "Spring Boot",
      "Spring MVC",
      "MySQL",
      "Spring Data JPA",
      "Hibernate",
      "HTML",
      "CSS",
      "JavaScript",
      "Tesseract OCR",
      "Docker",
      "Render",
      "Vercel",
    ],
    architectureNodes: [
      {
        layer: "Frontend & Poster Check",
        tech: "HTML · CSS · JavaScript · Vercel (/api/* Proxy)",
        role: "Serves camp search, counter selection, My Token retrieval, idempotent booking retries, and editable OCR poster checks.",
      },
      {
        layer: "Spring Boot API & Concurrency",
        tech: "Java 17 · Spring Boot · Spring MVC · Tesseract OCR",
        role: "Handles approval workflows, bilingual eng/tam poster matching, MySQL row-level locking on final tokens, and attendance.",
      },
      {
        layer: "MySQL Persistence & Tests",
        tech: "MySQL · Spring Data JPA · Hibernate · Docker · Render",
        role: "Persists camps, counters, bookings, and staff roles; verified via integration tests covering races, retries, and OCR edge cases.",
      },
    ],
    showcaseImage: "/projects/nalamcamp/showcase.jpg",
    workflowImage: "/projects/nalamcamp/workflow.png",
    operationalLoop: [
      "ORGANIZER SUBMITS CAMP",
      "REVIEWER APPROVAL",
      "PUBLIC DIRECTORY",
      "OCR POSTER CHECK",
      "COUNTER SELECTION",
      "ROW-LOCKED TOKEN",
      "MY TOKEN & CHECK-IN",
    ],
    directoryTree: `Nalamcamp/
├── src/
│   ├── main/
│   │   ├── resources/static/              # Frontend HTML, CSS, JS & Vercel API routing
│   │   └── java/in/nalamcamp/Nalamcamp/
│   │       ├── controller/                # Camps, counters, bookings, poster checks, staff, attendance
│   │       ├── service/                   # Approval workflow, locking, OCR matching, check-in logic
│   │       ├── repository/                # Spring Data JPA database queries & persistence
│   │       └── dto/                       # API request and response models
│   └── test/                              # Integration tests (races, retries, OCR, cancellations)
├── Dockerfile                             # Backend container build (Render deployment)
└── pom.xml                                # Maven dependencies & build configuration`,
    evaluationHighlights: [
      {
        title: "Last-Token Row Locking",
        detail:
          "Locks the selected counter row in MySQL during booking creation so two simultaneous requests cannot claim the final token.",
      },
      {
        title: "Idempotent Booking Retries",
        detail:
          "Preserves the frontend request key so retrying after a dropped response retrieves the existing reservation instead of double-booking.",
      },
      {
        title: "Bilingual Poster Verification",
        detail:
          "Extracts English or Tamil poster text via Tesseract OCR, lets residents correct reading errors, flags mismatches, and routes unclear cases to manual review.",
      },
      {
        title: "Cancellation & Attendance Integrity",
        detail:
          "Cancelling an online reservation releases capacity back to the counter; duplicate staff check-ins are flagged with the original check-in timestamp.",
      },
      {
        title: "Integration Test Coverage (mvnw verify)",
        detail:
          "Suite tests competing last-token requests, booking retries, cancellations, duplicate check-ins, poster discrepancies, and ambiguous matches.",
      },
    ],
    localSetup: [
      {
        label: "1. Clone & Create MySQL Database",
        commands: [
          "git clone https://github.com/bharathkumar3251/SWYNEX-Complete-Deployed-Application.git",
          "cd .\\SWYNEX-Complete-Deployed-Application\\Nalamcamp",
          "",
          "# In MySQL Workbench / CLI:",
          "CREATE DATABASE IF NOT EXISTS nalamcamp CHARACTER SET utf8mb4;",
        ],
      },
      {
        label: "2. Configure PowerShell Env & Run (Java 17 + Tesseract)",
        commands: [
          '$env:SPRING_DATASOURCE_URL = "jdbc:mysql://127.0.0.1:3306/nalamcamp"',
          '$env:SPRING_DATASOURCE_USERNAME = "<your-mysql-username>"',
          '$env:SPRING_DATASOURCE_PASSWORD = "<your-mysql-password>"',
          '$env:TESSERACT_PATH = "C:\\Program Files\\Tesseract-OCR\\tesseract.exe"',
          ".\\mvnw.cmd spring-boot:run",
          "",
          "# Run integration tests (against a dedicated test DB):",
          ".\\mvnw.cmd verify",
        ],
        note: "Serves frontend and API together at http://localhost:8080/ locally.",
      },
    ],
    liveUrl: "https://nalamcamp-intern.vercel.app/",
    githubUrl: "https://github.com/bharathkumar3251/SWYNEX-Complete-Deployed-Application",
    certificateUrl:
      "https://drive.google.com/file/d/1kQ6Mut6kkGQjMLrf0jfizKIQRYSqlmv-/view?usp=drivesdk",
  },
  {
    index: "01",
    tier: "basic",
    title: "HireReadyAI",
    slug: "hireready-ai",
    subtitle: "AI-Powered Placement Intelligence Platform",
    category: "AI / Placement Intelligence",
    shortCategory: "Basic Project · AI Placement Platform",
    visualTheme: "placement",
    featured: false,
    contextTag: "Student Readiness & Recruiter Evaluation",
    description:
      "An AI-powered recruitment and placement preparation platform that bridges the gap between students and recruiters through intelligent assessments, personalized career guidance and automated candidate evaluation.",
    overview:
      "An AI-powered recruitment and placement preparation platform that bridges the gap between students and recruiters through intelligent assessments, personalized career guidance and automated candidate evaluation.",
    problem:
      "Students struggle to benchmark resume ATS quality, practice multi-round interviews, and track placement readiness in one place, while recruiters spend heavy manual effort screening and shortlisting candidates.",
    solution:
      "Built a dual-portal placement intelligence platform powered by Google Gemini AI, Supabase, and PostgreSQL—combining AI resume ATS analysis, mock interviews, coding/aptitude assessments, and automated candidate matching.",
    features: [
      "AI resume analysis, optimization and ATS scoring",
      "Personalized multi-round mock interviews",
      "Coding challenges and aptitude assessments",
      "Placement readiness scoring and career analytics",
      "Job and internship portal",
      "AI-assisted candidate matching and shortlisting",
      "Dedicated student and recruiter dashboards",
    ],
    technologies: [
      { group: "Frontend", items: ["React.js", "TypeScript", "Tailwind CSS", "Vite"] },
      { group: "AI & Intelligence", items: ["Google Gemini AI", "REST APIs"] },
      { group: "Backend & Data", items: ["Supabase", "PostgreSQL"] },
      { group: "Deployment", items: ["Vercel"] },
    ],
    allTech: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Supabase",
      "PostgreSQL",
      "Google Gemini AI",
      "REST APIs",
      "Vercel",
    ],
    architectureNodes: [
      {
        layer: "Student & Recruiter UI",
        tech: "React.js · TypeScript · Tailwind CSS · Vite",
        role: "Dedicated dual dashboards for resume uploads, mock interviews, assessments, job postings, and candidate shortlisting.",
      },
      {
        layer: "AI Intelligence Layer",
        tech: "Google Gemini AI · REST APIs",
        role: "Drives ATS resume scoring, interview simulation, personalized career feedback, and candidate-to-role matching.",
      },
      {
        layer: "Data & Auth Layer",
        tech: "Supabase · PostgreSQL · Vercel",
        role: "Handles authentication, resume file storage, real-time APIs, and structured storage for assessments, jobs, and results.",
      },
    ],
    showcaseImage: "/projects/hirereadyai/showcase.jpg",
    workflowImage: "/projects/hirereadyai/workflow.jpg",
    portals: [
      {
        id: "student",
        title: "Student Workflow",
        badge: "PORTAL // STUDENT",
        summary:
          "Prepare, practice, improve, and get hired through guided AI assessments and placement readiness analytics.",
        capabilities: [
          "Upload Resume & Get ATS Analysis",
          "Take AI-Powered Multi-Round Mock Interviews",
          "Practice Coding Challenges & Aptitude Assessments",
          "View Placement Readiness Score & Apply to Jobs",
        ],
      },
      {
        id: "recruiter",
        title: "Recruiter Workflow",
        badge: "PORTAL // RECRUITER",
        summary:
          "Find, evaluate, shortlist, and hire matching student talent with AI-scored resumes and assessment analytics.",
        capabilities: [
          "Post Jobs & Internship Opportunities",
          "Get AI-Matched Candidate Profiles",
          "Evaluate Resumes, ATS Scores & Assessment Results",
          "Shortlist Applicants & Track Hiring Progress",
        ],
      },
    ],
    operationalLoop: [
      "RESUME & ATS CHECK",
      "MOCK INTERVIEWS",
      "CODING & APTITUDE",
      "READINESS ANALYTICS",
      "JOB & INTERNSHIP PORTAL",
      "AI CANDIDATE MATCHING",
      "SHORTLIST & HIRE",
    ],
    liveUrl: "https://hire-ready-ai-nu.vercel.app/",
    githubUrl: "https://github.com/bharathkumar3251/HireReadyAi",
  },
  {
    index: "02",
    tier: "basic",
    title: "P2P – Pixel2Parcel",
    slug: "pixel2parcel",
    subtitle: "From Pixels to Verified Urban Parcels",
    category: "Artificial Intelligence / Computer Vision / GIS",
    shortCategory: "Basic Project · Government Urban GIS",
    visualTheme: "cadastral",
    featured: false,
    contextTag: "Department of Land Resources (DoLR) · Govt of India Concept",
    description:
      "An AI-powered Government GIS platform for automated urban cadastral mapping, topology validation, intelligent verification (UMAI), and digital land record management.",
    overview:
      "Pixel2Parcel (P2P) is a production-grade Government GIS Platform designed for the Department of Land Resources (DoLR), Ministry of Rural Development, Government of India. It automates urban cadastral parcel mapping from drone imagery, orthophotos, DSM/DTM, and GIS datasets—generating GIS-ready polygons, validating topology, scoring explainable confidence and risk via UMAI, supporting GNSS/CORS field verification, and separating Government and Citizen portals.",
    problem:
      "Urban cadastral mapping is highly manual, time-consuming, and requires extensive field verification. Surveyors need a way to automate parcel boundary extraction while focusing field visits strictly on uncertain parcels.",
    solution:
      "Built around five core innovations—AI-Based Cadastral Mapping, GIS-Ready Parcel Generation, UMAI Intelligent Verification (MAP → DETECT → VALIDATE → RISK → VERIFY → LEARN), Explainable Topology & Risk Validation, and Verified Cadastral Management with separate Government and Citizen portals.",
    features: [
      "AI-powered parcel boundary extraction (U-Net++ & YOLO)",
      "GIS-ready parcel generation (GeoJSON, Shapefile, KML, PostGIS)",
      "Automated topology validation (overlaps, gaps, invalid polygons)",
      "Explainable confidence & risk engine (UMAI)",
      "GNSS/CORS-assisted priority field verification",
      "Interactive OpenLayers Government WebGIS geometry editor",
      "CesiumJS & Resium 3D urban terrain & parcel visualization",
      "Digital Land Record PDF generation & independent Citizen Portal",
    ],
    technologies: [
      {
        group: "Frontend & 3D GIS",
        items: [
          "React 18",
          "TypeScript",
          "Vite",
          "Tailwind CSS",
          "Zustand",
          "OpenLayers",
          "CesiumJS",
          "Resium",
        ],
      },
      {
        group: "Backend & Geospatial",
        items: [
          "FastAPI",
          "Python",
          "SQLAlchemy",
          "Pydantic",
          "Rasterio",
          "GDAL",
          "GeoPandas",
          "Shapely",
          "PyProj",
        ],
      },
      { group: "AI & Computer Vision", items: ["PyTorch", "U-Net++", "YOLO", "OpenCV"] },
      {
        group: "Database & Survey Formats",
        items: [
          "PostgreSQL",
          "PostGIS",
          "GeoTIFF",
          "GeoJSON",
          "Shapefile",
          "KML / KMZ",
          "WMS / WMTS",
        ],
      },
    ],
    allTech: [
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "OpenLayers",
      "CesiumJS",
      "Python",
      "FastAPI",
      "PyTorch",
      "U-Net++",
      "YOLO",
      "OpenCV",
      "PostGIS",
      "GDAL",
      "GeoPandas",
    ],
    architectureNodes: [
      {
        layer: "Government WebGIS & Citizen UI",
        tech: "React 18 · TypeScript · Zustand · OpenLayers · CesiumJS",
        role: "Provides the 16-module Survey/GIS Officer workspace with geometry editing and 3D terrain view, plus an isolated Citizen Portal.",
      },
      {
        layer: "AI & Geospatial Processing Pipeline",
        tech: "FastAPI · PyTorch · U-Net++ · YOLO · Rasterio · GDAL · Shapely",
        role: "Validates CRS/raster inputs, extracts buildings/roads/parcels, vectorizes polygons, runs topology checks, and scores UMAI risk.",
      },
      {
        layer: "Cadastral Spatial Store",
        tech: "PostgreSQL · PostGIS · GNSS/CORS · Digital Land Record PDF",
        role: "Stores verified parcel geometries, GNSS/CORS observations, audit history, and citizen complaints.",
      },
    ],
    showcaseImage: "/projects/pixel2parcel/showcase.jpg",
    umaiLoop: ["MAP", "DETECT", "VALIDATE", "RISK", "VERIFY", "LEARN"],
    operationalLoop: [
      "SURVEY UPLOAD",
      "INPUT VALIDATION",
      "RASTER PREPROCESS",
      "U-NET++ + YOLO",
      "PARCEL EXTRACTION",
      "GIS POLYGON GEN",
      "TOPOLOGY CHECK",
      "CONFIDENCE & RISK",
      "GNSS/CORS VERIFY",
      "GEOMETRY APPROVAL",
      "VERIFIED CADASTRAL MAP",
    ],
    portals: [
      {
        id: "government",
        title: "Government Portal (16 Modules)",
        badge: "PORTAL // SURVEY & REVENUE OFFICERS",
        summary:
          "Designed for Survey Officers, GIS Analysts, and Revenue Inspectors with full AI extraction, topology checks, UMAI risk scoring, WebGIS editing, GNSS verification, and 3D visualization.",
        capabilities: [
          "Survey Workspace, Input Validation & AI Feature/Parcel Extraction",
          "GIS Polygon Generation & Automated Topology Validation",
          "Confidence Engine, Explainable Risk Engine & GNSS/CORS Verification",
          "OpenLayers Geometry Editor, CesiumJS 3D View, GIS Export & Complaints",
        ],
      },
      {
        id: "citizen",
        title: "Citizen Portal (Isolated Public View)",
        badge: "PORTAL // PUBLIC ACCESS",
        summary:
          "Completely independent public interface for searching verified parcels, viewing land-use records, downloading land record cards, and tracking complaints—isolated from internal AI/GIS/GNSS modules.",
        capabilities: [
          "Search Parcels & View Verified Parcel Boundaries",
          "View Land-Use Information & Download Verified Land Record Cards",
          "Raise Cadastral Complaints & Track Complaint Status",
          "Strictly Isolated from Government WebGIS, Risk, GNSS & Editing Tools",
        ],
      },
    ],
    surveyInputs: [
      { dataset: "Drone RGB Imagery", format: "TIFF, JPG, PNG" },
      { dataset: "Orthophoto (ORI)", format: "GeoTIFF" },
      { dataset: "Digital Surface Model (DSM)", format: "GeoTIFF" },
      { dataset: "Digital Terrain Model (DTM)", format: "GeoTIFF" },
      { dataset: "Existing Parcel Layer", format: "GeoJSON, Shapefile, KML, KMZ" },
      { dataset: "GNSS/CORS Survey Data", format: "CSV, GeoJSON" },
    ],
    algorithms: [
      { name: "U-Net++", purpose: "Semantic segmentation for parcel boundary extraction" },
      { name: "YOLO", purpose: "Building and road object detection" },
      { name: "Contour Detection", purpose: "Boundary extraction from segmentation masks" },
      { name: "Morphological Operations", purpose: "Noise removal and mask refinement" },
      { name: "Connected Component Analysis", purpose: "Separate individual parcel regions" },
      { name: "Raster-to-Vector Conversion", purpose: "Convert raster masks into GIS polygons" },
      {
        name: "Topology Validation",
        purpose: "Detect overlaps, gaps, invalid polygons, and conflicts",
      },
    ],
    comparisonRows: [
      {
        capability: "AI Parcel Extraction",
        existing: "Partial",
        pixel2parcel: "Automated (U-Net++ & YOLO)",
      },
      {
        capability: "GIS-Ready Parcel Generation",
        existing: "Partial",
        pixel2parcel: "Full (GeoJSON, Shapefile, KML, PostGIS)",
      },
      {
        capability: "Automated Topology Validation",
        existing: "Limited",
        pixel2parcel: "Built-in Overlaps, Gaps & Conflict Checks",
      },
      {
        capability: "Confidence-Based Verification",
        existing: "Not Supported",
        pixel2parcel: "UMAI Confidence Scoring",
      },
      {
        capability: "Explainable Risk Engine",
        existing: "Not Supported",
        pixel2parcel: "Explainable Verification Reasons",
      },
      {
        capability: "GNSS Priority Verification",
        existing: "Manual",
        pixel2parcel: "Risk-Prioritized GNSS/CORS",
      },
      {
        capability: "Editable Government WebGIS",
        existing: "Limited",
        pixel2parcel: "OpenLayers + CesiumJS 3D",
      },
      {
        capability: "Separate Citizen Portal",
        existing: "Limited",
        pixel2parcel: "Isolated Public Portal",
      },
    ],
    impactAreas: [
      {
        area: "Social",
        impact: "Faster access to updated land information and reduced surveyor workload.",
      },
      {
        area: "Economic",
        impact: "Lower surveying costs and improved cadastral productivity.",
      },
      {
        area: "Environmental",
        impact: "Fewer field visits and reduced paper-based workflows.",
      },
      {
        area: "Government",
        impact: "Faster urban cadastral modernization and improved land record reliability.",
      },
    ],
    evaluationHighlights: [
      {
        title: "Feasibility & Strategy",
        detail:
          "Pre-trained AI + open-source GIS + drone/ORI/DSM/GNSS inputs fine-tuned on cadastral datasets, reserving GNSS field checks for high-risk parcels and storing verified corrections for retraining.",
      },
      {
        title: "Mathematical Models",
        detail:
          "Combines AI Model Weight Update, Building Height Calculation (DSM/DTM), Parcel Confidence Score, and Explainable Risk Score.",
      },
      {
        title: "Research References",
        detail:
          "Informed by SVAMITVA Scheme (DoLR), AIKosh, ISRO Bhuvan Geoportal, Naksha Portal (DoLR), ISPRS Potsdam Dataset, and Project Vaayu.",
      },
    ],
    futureScope: [
      "Real-time GNSS/CORS integration",
      "AI feedback and retraining pipeline",
      "Advanced cadastral change detection",
      "Multi-city scalable deployment",
      "Digital Twin ready 3D cadastral visualization",
    ],
    liveUrl: "https://pixel2-parcel-oi497xxps-bharath-f75f.vercel.app",
    githubUrl: "https://github.com/bharathkumar3251/Pixel2Parcel",
  },
  {
    index: "03",
    tier: "basic",
    title: "AgriMate",
    slug: "agrimate",
    subtitle: "Smart Farming Support System",
    category: "Full Stack Engineering",
    shortCategory: "Basic Project · Offline-First AgriTech",
    visualTheme: "agriculture",
    featured: false,
    contextTag: "Bilingual EN/Tamil Farmer Companion · Node.js + MongoDB",
    description:
      "A comprehensive, offline-first web application supporting Indian farmers with real-time crop prices, 5-day weather forecasts, bilingual English & Tamil AI voice assistant, government schemes, soil testing, pest alerts, and a farmer marketplace.",
    overview:
      "AgriMate is a mobile-friendly, offline-first Smart Farming Support System built with semantic HTML5, CSS3, Vanilla JavaScript, a framework-free Node.js core HTTP backend, and MongoDB. It unifies 14 farmer-centric modules spanning market price forecasting, location-based weather alerts, English/Tamil voice navigation, scheme eligibility checks, soil NPK fertilizer guidance, AI pest/disease alerts, profitability analytics, and farmer-to-farmer commerce.",
    problem:
      "Indian farmers often lack unified, regional-language access to district-level mandi crop prices, hyperlocal weather warnings, government scheme eligibility checks, and reliable offline tools in low-connectivity rural areas.",
    solution:
      "Built an offline-first PWA-ready web application using Vanilla JavaScript managers (`LanguageManager`, `VoiceAssistant`, `WeatherManager`, `CropPricesManager`, `AgrimateApp`) paired with a dependency-free Node.js HTTP server (`20+` REST endpoints) and MongoDB with in-memory fallback.",
    features: [
      "Crop Price Management by state/district with forecasting & offline cache",
      "5-Day Weather Forecasting with UV, rainfall, humidity & farming alerts",
      "Bilingual AI Voice Assistant (English & Tamil speech recognition)",
      "Government Schemes directory, eligibility checker & bookmarking",
      "Soil Testing & AI NPK fertilizer / crop recommendations",
      "Pest & Disease Alert database with AI image disease detection",
      "Farmer Marketplace, Loan/Crop Insurance & Profitability Calculator",
      "Seasonal Kharif/Rabi/Summer planning, 24/7 Helpline & Offline PWA sync",
    ],
    technologies: [
      {
        group: "Frontend & Offline",
        items: [
          "HTML5",
          "CSS3",
          "Vanilla JavaScript",
          "LocalStorage API",
          "Service Workers",
          "Font Awesome",
        ],
      },
      {
        group: "Backend (No Express)",
        items: ["Node.js Core HTTP", "Custom Router", "CORS", "Async/Await", "20+ REST Endpoints"],
      },
      {
        group: "Database & Fallback",
        items: ["MongoDB (Local / Atlas)", "Connection Pooling", "In-Memory Fallback Storage"],
      },
      {
        group: "JS Managers & i18n",
        items: ["LanguageManager (EN/TA)", "VoiceAssistant", "WeatherManager", "CropPricesManager"],
      },
    ],
    allTech: [
      "HTML5",
      "CSS3",
      "Vanilla JavaScript",
      "Node.js",
      "MongoDB",
      "REST APIs",
      "Web Speech API",
      "Service Workers",
      "English / Tamil",
    ],
    architectureNodes: [
      {
        layer: "Offline-First Frontend",
        tech: "HTML5 · CSS3 · Vanilla JS · LocalStorage · Service Workers",
        role: "Delivers 14 agricultural modules with English/Tamil switching, speech navigation, and automatic background sync when online.",
      },
      {
        layer: "Node.js Core HTTP API",
        tech: "Node.js HTTP Module · Custom Router · 20+ Endpoints",
        role: "Handles /api/crops, /api/prices, /api/schemes, /api/users, and /api/health without external framework overhead.",
      },
      {
        layer: "MongoDB & Caching Layer",
        tech: "MongoDB (Local / Atlas) · 24h Price / 1h Weather / 7d Scheme Cache",
        role: "Persists crops, schemes, and farmer profiles with connection pooling and graceful in-memory fallback.",
      },
    ],
    showcaseImage: "/projects/agrimate/showcase.jpg",
    directoryTree: `Agrimate/
├── frontend/
│   ├── index.html                 # Main responsive UI (English & Tamil)
│   ├── styles/main.css            # Farm theme styling (1000+ lines, WCAG 2.1)
│   ├── scripts/
│   │   ├── main.js                # AgrimateApp core logic
│   │   ├── voiceAssistant.js      # Bilingual speech recognition & synthesis
│   │   ├── weather.js             # WeatherManager (5-day & geolocation)
│   │   ├── cropPrices.js          # CropPricesManager & forecasting
│   │   └── language.js            # LanguageManager (EN / TA persistence)
│   └── assets/                    # Images & icons
├── backend/
│   ├── server.js                  # Node.js core HTTP server (No Express)
│   ├── db/mongoConnection.js      # MongoDB connection pooling & fallback
│   ├── models/                    # crops.js, schemes.js, users.js
│   └── controllers/               # cropController, schemeController, userController
├── package.json
└── README.md`,
    operationalLoop: [
      "SELECT LANGUAGE (EN/TA)",
      "VOICE / SEARCH INPUT",
      "CROP & WEATHER CHECK",
      "SOIL & PEST DIAGNOSIS",
      "SCHEME ELIGIBILITY",
      "PROFITABILITY & MARKET",
      "OFFLINE CACHE SYNC",
    ],
    evaluationHighlights: [
      {
        title: "Framework-Free Node.js HTTP Server",
        detail:
          "Built directly on Node's core HTTP module with custom URL pattern routing, CORS headers, try-catch error boundaries, and graceful MongoDB fallback.",
      },
      {
        title: "Offline-First Caching Strategy",
        detail:
          "Caches crop prices (24h), weather (1h), schemes (7d), and language/user preferences in LocalStorage & Service Workers for low-connectivity farms.",
      },
      {
        title: "Bilingual EN & Tamil Voice Accessibility",
        detail:
          "Complete English and Tamil translation coverage paired with Web Speech recognition and audio guidance via VoiceAssistant.",
      },
    ],
    futureScope: [
      "Video tutorials for farming techniques & telemedicine advisory",
      "Payment gateway integration for the farmer marketplace",
      "SMS alerts for crop price changes",
      "Mobile app (React Native / Flutter) & IoT sensor integration",
      "Blockchain supply chain tracking & ML crop recommendations",
    ],
    localSetup: [
      {
        label: "1. Configure MongoDB & Start Backend",
        commands: [
          "cd Agrimate",
          "npm install",
          "",
          "# Option A: Local MongoDB (mongod), or Option B: Atlas",
          "set MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/agrimate",
          "npm start",
        ],
        note: "Backend API runs at http://localhost:3000/api (GET /api/health).",
      },
      {
        label: "2. Serve Frontend",
        commands: [
          "cd frontend",
          "python -m http.server 8000",
          "# Or: npx http-server frontend -p 8000",
        ],
        note: "Visit http://localhost:8000 in your browser.",
      },
    ],
    githubUrl: "https://github.com/DEEPAK896-FDL/AgriMate",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const basicProjects = projects.filter((p) => p.tier === "basic");

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
