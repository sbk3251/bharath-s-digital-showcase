import { DUMMY } from "./assets";

export type ProjectCategory =
  | "AI / ML"
  | "Web Development"
  | "Hackathon"
  | "UI/UX"
  | "Data Science"
  | "Other";

export type Project = {
  title: string;
  slug: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  featured: boolean;
  year: string;
  /** Replace with /projects/project-01/cover.jpg */
  coverImage: string;
  screenshots: { src: string; caption: string }[];
  overview: string;
  problem: string;
  solution: string;
  features: { title: string; description: string }[];
  technologies: { group: string; items: string[] }[];
  architectureImage: string;
  contribution: string[];
  challenges: string[];
  outcome: string[];
  githubUrl: string;
  liveUrl: string;
  docsUrl?: string;
};

export const projectCategories: (ProjectCategory | "All")[] = [
  "All",
  "AI / ML",
  "Web Development",
  "Hackathon",
  "UI/UX",
  "Data Science",
  "Other",
];

const CAPTIONS = ["Dashboard", "Home page", "Analytics", "Forms", "Mobile view", "Settings"];

const shots = (offset = 0): { src: string; caption: string }[] => {
  const screens = [...DUMMY.screens];
  return CAPTIONS.map((caption, i) => ({
    src: screens[(i + offset) % screens.length] ?? screens[0]!,
    caption,
  }));
};

const stack = (
  frontend: string[],
  backend: string[],
  aiml: string[] = [],
  database: string[] = [],
  tools: string[] = ["Git", "GitHub", "Docker"],
) =>
  [
    { group: "Frontend", items: frontend },
    { group: "Backend", items: backend },
    { group: "AI/ML", items: aiml },
    { group: "Database", items: database },
    { group: "Tools", items: tools },
  ].filter((g) => g.items.length > 0);

export const projects: Project[] = [
  {
    title: "SmartPort AI",
    slug: "smartport-ai",
    tagline: "AI-powered port congestion management",
    description:
      "Forecasts vessel congestion and optimises berth allocation to cut waiting time at busy ports.",
    category: "AI / ML",
    featured: true,
    year: "2026",
    coverImage: DUMMY.project[0],
    screenshots: shots(0),
    overview:
      "SmartPort AI is a decision-support platform for port operations teams. It ingests vessel schedules, weather feeds and historical turnaround data, then predicts congestion windows and recommends berth assignments in real time.",
    problem:
      "Ports lose millions of dollars every year to unplanned vessel waiting time. Berth allocation is still largely manual, based on spreadsheets and experience, and cannot react to weather or schedule shifts fast enough.",
    solution:
      "A forecasting engine combining gradient boosting on historical turnaround data with a constraint-based allocation solver, wrapped in an operations dashboard that shows congestion risk hours before it happens.",
    features: [
      { title: "Congestion forecasting", description: "72-hour rolling congestion probability per berth." },
      { title: "Berth optimiser", description: "Constraint solver that reshuffles assignments in seconds." },
      { title: "Live vessel map", description: "Geospatial view of inbound traffic with ETA drift alerts." },
      { title: "Scenario planner", description: "What-if simulation for weather delays and priority cargo." },
      { title: "Ops dashboard", description: "KPIs for turnaround time, utilisation and idle hours." },
      { title: "Alerting", description: "Threshold-based notifications to operations channels." },
    ],
    technologies: stack(
      ["React", "TypeScript", "Tailwind CSS"],
      ["FastAPI", "Python"],
      ["XGBoost", "Pandas", "Scikit-learn"],
      ["PostgreSQL"],
    ),
    architectureImage: DUMMY.architecture,
    contribution: [
      "Designed and trained the congestion forecasting model and its feature pipeline.",
      "Built the FastAPI service layer and the schedule ingestion jobs.",
      "Implemented the operations dashboard including the live map and scenario planner.",
    ],
    challenges: [
      "Historical data was sparse and inconsistent across terminals, requiring heavy cleaning and imputation.",
      "The allocation solver had to return results in under two seconds to be usable in live operations.",
    ],
    outcome: [
      "Reduced simulated average waiting time by 27% against the baseline schedule.",
      "Selected as a finalist project in an inter-college innovation showcase.",
    ],
    githubUrl: "https://github.com/your-github-handle/smartport-ai",
    liveUrl: "https://smartport-ai.example.com",
    docsUrl: "https://example.com/docs/smartport-ai",
  },
  {
    title: "AGRIMATE",
    slug: "agrimate",
    tagline: "Smart farming assistant",
    description:
      "Crop recommendation, disease detection and market insight in one assistant built for small farms.",
    category: "AI / ML",
    featured: true,
    year: "2026",
    coverImage: DUMMY.project[1],
    screenshots: shots(1),
    overview:
      "AGRIMATE helps small and medium farmers make better decisions each season with crop recommendations, leaf-disease detection from a phone photo, and local price trends.",
    problem:
      "Small farmers rarely have access to agronomy advice. Wrong crop choices and late disease detection cause avoidable losses every single season.",
    solution:
      "A mobile-first assistant combining a soil and weather based recommendation model, a CNN leaf-disease classifier, and a price trend module — all in a low-bandwidth interface.",
    features: [
      { title: "Crop recommendation", description: "Soil, weather and season aware suggestions." },
      { title: "Disease detection", description: "Leaf image classification with treatment guidance." },
      { title: "Price trends", description: "Local mandi price history and simple forecasts." },
      { title: "Offline-friendly UI", description: "Works on low bandwidth with cached results." },
      { title: "Regional language", description: "Content localised for regional readability." },
    ],
    technologies: stack(
      ["React", "Tailwind CSS"],
      ["Flask", "Python"],
      ["TensorFlow", "Scikit-learn", "NumPy"],
      ["MongoDB"],
    ),
    architectureImage: DUMMY.architecture,
    contribution: [
      "Trained and fine-tuned the leaf-disease CNN and packaged it for inference.",
      "Built the recommendation API and the caching layer for offline use.",
      "Designed the mobile-first interface and localisation structure.",
    ],
    challenges: [
      "Field images are noisy — lighting and background variation hurt classifier accuracy badly.",
      "Keeping the model small enough for cheap hosting and fast mobile responses.",
    ],
    outcome: [
      "94% validation accuracy on the curated leaf-disease dataset.",
      "Piloted with a small group of test users for feedback.",
    ],
    githubUrl: "https://github.com/your-github-handle/agrimate",
    liveUrl: "https://agrimate.example.com",
  },
  {
    title: "JobGuard AI",
    slug: "jobguard-ai",
    tagline: "AI-powered fake job scam detection",
    description:
      "Scores job postings for scam risk using explainable NLP signals and recruiter reputation checks.",
    category: "AI / ML",
    featured: true,
    year: "2026",
    coverImage: DUMMY.project[2],
    screenshots: shots(2),
    overview:
      "JobGuard AI analyses a job posting and returns a risk score with human-readable reasons, helping students avoid fraudulent listings and fee-based scams.",
    problem:
      "Fake job listings target students aggressively. Most victims cannot tell a legitimate posting from a scam until money has already changed hands.",
    solution:
      "An NLP classifier on posting text combined with heuristic signals — payment requests, domain age, contact channels — surfaced as an explainable risk breakdown.",
    features: [
      { title: "Risk score", description: "0–100 scam likelihood with confidence band." },
      { title: "Explainability", description: "Highlighted phrases that drove the score." },
      { title: "Domain checks", description: "Recruiter email and domain reputation signals." },
      { title: "Browser paste", description: "Paste any posting and get an instant verdict." },
      { title: "Report history", description: "Saved analyses for comparison." },
    ],
    technologies: stack(
      ["React", "TypeScript", "Tailwind CSS"],
      ["FastAPI", "Node.js"],
      ["Scikit-learn", "Pandas"],
      ["PostgreSQL"],
    ),
    architectureImage: DUMMY.architecture,
    contribution: [
      "Built the labelled dataset pipeline and the text classification model.",
      "Implemented the explainability layer that maps model weights back to phrases.",
      "Developed the full frontend and result visualisation.",
    ],
    challenges: [
      "Class imbalance — genuine listings vastly outnumber confirmed scams.",
      "Avoiding false positives that would discredit legitimate small companies.",
    ],
    outcome: [
      "0.93 F1 score on the held-out evaluation set.",
      "Demoed at a hackathon and shortlisted for the final round.",
    ],
    githubUrl: "https://github.com/your-github-handle/jobguard-ai",
    liveUrl: "https://jobguard.example.com",
  },
  {
    title: "AgentFlow AI",
    slug: "agentflow-ai",
    tagline: "Multi-agent business operating system",
    description:
      "Coordinated AI agents that handle research, drafting and follow-ups across a small business workflow.",
    category: "AI / ML",
    featured: true,
    year: "2026",
    coverImage: DUMMY.project[3],
    screenshots: shots(3),
    overview:
      "AgentFlow AI lets a small team describe a business process once and have specialised agents execute it — research, draft, review and hand off with a human in the loop.",
    problem:
      "Small teams drown in repetitive knowledge work. Single-prompt AI tools do not carry context across a multi-step process.",
    solution:
      "A task graph where each node is an agent with tools and memory, plus a review console where humans approve or redirect steps.",
    features: [
      { title: "Agent graph", description: "Visual builder for multi-step agent workflows." },
      { title: "Human in the loop", description: "Approval gates before any external action." },
      { title: "Shared memory", description: "Context carried across every step of a run." },
      { title: "Run history", description: "Replayable traces for every workflow execution." },
      { title: "Tool registry", description: "Pluggable tools with scoped permissions." },
    ],
    technologies: stack(["React", "TypeScript", "Tailwind CSS"], ["FastAPI", "Node.js"], ["Python", "Pandas"], ["PostgreSQL"]),
    architectureImage: DUMMY.architecture,
    contribution: [
      "Designed the agent orchestration model and the run-trace format.",
      "Built the visual workflow editor and the review console.",
    ],
    challenges: [
      "Preventing runaway agent loops while keeping workflows flexible.",
      "Designing a trace UI that stays readable for long runs.",
    ],
    outcome: ["Ran 200+ internal test workflows with a 91% completion rate."],
    githubUrl: "https://github.com/your-github-handle/agentflow-ai",
    liveUrl: "https://agentflow.example.com",
  },
  {
    title: "Pawlio",
    slug: "pawlio",
    tagline: "Pet adoption UI/UX platform",
    description: "A warm, trustworthy adoption experience with shelter profiles and match-based discovery.",
    category: "UI/UX",
    featured: false,
    year: "2025",
    coverImage: DUMMY.project[4],
    screenshots: shots(4),
    overview:
      "Pawlio reimagines pet adoption as a guided, emotionally warm journey instead of a list of listings.",
    problem: "Adoption sites feel like classifieds — cold, cluttered and hard to trust.",
    solution:
      "A design system and prototype built around match questions, shelter transparency and post-adoption support.",
    features: [
      { title: "Match flow", description: "Lifestyle questions that shape recommendations." },
      { title: "Shelter profiles", description: "Verified shelters with transparent history." },
      { title: "Adoption tracker", description: "Status timeline from application to home." },
      { title: "Design system", description: "Complete component library in Figma." },
    ],
    technologies: stack(["React", "Tailwind CSS", "Figma"], [], [], [], ["Figma", "Git"]),
    architectureImage: DUMMY.architecture,
    contribution: ["Owned research, wireframes, the design system and the coded prototype."],
    challenges: ["Balancing emotional warmth with the credibility adoption requires."],
    outcome: ["Prototype tested with 15 users; task success rate improved from 62% to 90%."],
    githubUrl: "https://github.com/your-github-handle/pawlio",
    liveUrl: "https://pawlio.example.com",
  },
  {
    title: "Script2Scene",
    slug: "script2scene",
    tagline: "AI-assisted scene visualization",
    description: "Turns screenplay text into storyboard-ready scene frames and shot notes.",
    category: "AI / ML",
    featured: false,
    year: "2025",
    coverImage: DUMMY.project[5],
    screenshots: shots(5),
    overview:
      "Script2Scene parses a screenplay, extracts scene structure and generates a visual storyboard with suggested shot types.",
    problem: "Storyboarding is slow and expensive for student filmmakers and indie creators.",
    solution: "Scene parsing plus generative visuals with an editable board and export to PDF.",
    features: [
      { title: "Script parser", description: "Extracts scenes, characters and locations." },
      { title: "Frame generation", description: "Visual frame per scene beat." },
      { title: "Shot suggestions", description: "Recommended camera framing per beat." },
      { title: "PDF export", description: "Share-ready storyboard document." },
    ],
    technologies: stack(["React", "Tailwind CSS"], ["FastAPI"], ["Python", "NumPy"], ["MongoDB"]),
    architectureImage: DUMMY.architecture,
    contribution: ["Built the script parsing pipeline and the storyboard editor."],
    challenges: ["Keeping character and location visuals consistent across frames."],
    outcome: ["Cut storyboard drafting time from days to under an hour in tests."],
    githubUrl: "https://github.com/your-github-handle/script2scene",
    liveUrl: "https://script2scene.example.com",
  },
  {
    title: "CampusConnect",
    slug: "campusconnect",
    tagline: "Event and club platform for campuses",
    description: "A single hub for club events, registrations and attendance across a college campus.",
    category: "Web Development",
    featured: false,
    year: "2025",
    coverImage: DUMMY.project[6],
    screenshots: shots(0),
    overview: "CampusConnect replaces scattered WhatsApp announcements with one structured event platform.",
    problem: "Students miss events because information lives across dozens of unofficial groups.",
    solution: "A club directory, event calendar, QR-based attendance and a personalised student feed.",
    features: [
      { title: "Event calendar", description: "Campus-wide calendar with filters." },
      { title: "QR attendance", description: "Fast check-in for organisers." },
      { title: "Club directory", description: "Profiles, members and past events." },
      { title: "Personal feed", description: "Recommendations by interest." },
    ],
    technologies: stack(["React", "Tailwind CSS"], ["Node.js", "FastAPI"], [], ["PostgreSQL"]),
    architectureImage: DUMMY.architecture,
    contribution: ["Built the frontend, the event data model and the QR attendance flow."],
    challenges: ["Handling event conflicts and duplicate registrations cleanly."],
    outcome: ["Used to run several test events with over 300 registrations."],
    githubUrl: "https://github.com/your-github-handle/campusconnect",
    liveUrl: "https://campusconnect.example.com",
  },
  {
    title: "MediTrack",
    slug: "meditrack",
    tagline: "Health record timeline",
    description: "A personal medical timeline that turns scattered reports into a readable health history.",
    category: "Web Development",
    featured: false,
    year: "2025",
    coverImage: DUMMY.project[7],
    screenshots: shots(1),
    overview: "MediTrack organises prescriptions, lab reports and visits into one chronological record.",
    problem: "Medical history lives in paper folders and random photos on a phone.",
    solution: "Structured record entry, OCR for report uploads and a shareable summary view.",
    features: [
      { title: "Health timeline", description: "Chronological view of every record." },
      { title: "Report OCR", description: "Extracts values from uploaded lab reports." },
      { title: "Trend charts", description: "Track key values across time." },
      { title: "Share summary", description: "Doctor-friendly one page export." },
    ],
    technologies: stack(["React", "Tailwind CSS"], ["FastAPI"], ["Pandas"], ["PostgreSQL"]),
    architectureImage: DUMMY.architecture,
    contribution: ["Built the timeline UI, chart layer and OCR ingestion service."],
    challenges: ["Report layouts vary wildly, making reliable extraction hard."],
    outcome: ["Extraction accuracy of 88% across the sample report set."],
    githubUrl: "https://github.com/your-github-handle/meditrack",
    liveUrl: "https://meditrack.example.com",
  },
  {
    title: "UrbanPulse",
    slug: "urbanpulse",
    tagline: "City mobility data explorer",
    description: "Interactive analysis of city traffic and transit data with clear, opinionated visuals.",
    category: "Data Science",
    featured: false,
    year: "2025",
    coverImage: DUMMY.project[8],
    screenshots: shots(2),
    overview: "UrbanPulse explores open mobility datasets to find where a city actually slows down.",
    problem: "Open mobility data is published but almost never made understandable to citizens.",
    solution: "A cleaned dataset pipeline plus an explorable dashboard with story-driven charts.",
    features: [
      { title: "Corridor analysis", description: "Slowdown hotspots across the day." },
      { title: "Transit overlay", description: "Compare road and transit performance." },
      { title: "Story mode", description: "Guided narrative through key findings." },
    ],
    technologies: stack(["React", "Tailwind CSS"], ["Flask"], ["Pandas", "NumPy", "Scikit-learn"], ["PostgreSQL"]),
    architectureImage: DUMMY.architecture,
    contribution: ["Owned the data pipeline, analysis notebooks and the dashboard."],
    challenges: ["Merging inconsistent open datasets with different time granularity."],
    outcome: ["Identified five recurring congestion corridors from three years of data."],
    githubUrl: "https://github.com/your-github-handle/urbanpulse",
    liveUrl: "https://urbanpulse.example.com",
  },
  {
    title: "ResumeRank",
    slug: "resumerank",
    tagline: "Resume-to-JD matching engine",
    description: "Scores a resume against a job description and suggests concrete improvements.",
    category: "AI / ML",
    featured: false,
    year: "2026",
    coverImage: DUMMY.project[9],
    screenshots: shots(3),
    overview: "ResumeRank helps students tailor their resume to a specific role with actionable gaps.",
    problem: "Students send one generic resume everywhere and never learn why they were filtered out.",
    solution: "Semantic matching between resume sections and JD requirements with a rewrite checklist.",
    features: [
      { title: "Match score", description: "Section-level alignment with the JD." },
      { title: "Gap list", description: "Missing skills and keywords, ranked." },
      { title: "Rewrite hints", description: "Suggested phrasing for weak bullets." },
    ],
    technologies: stack(["React", "TypeScript"], ["FastAPI"], ["Scikit-learn", "Pandas"], ["MongoDB"]),
    architectureImage: DUMMY.architecture,
    contribution: ["Built the matching model and the scoring interface."],
    challenges: ["Avoiding keyword-stuffing advice that hurts real readability."],
    outcome: ["Tested on 40 resumes with consistently useful gap suggestions."],
    githubUrl: "https://github.com/your-github-handle/resumerank",
    liveUrl: "https://resumerank.example.com",
  },
  {
    title: "HackKit",
    slug: "hackkit",
    tagline: "Hackathon starter toolkit",
    description: "An opinionated starter that gets a hackathon team from idea to demo in hours.",
    category: "Hackathon",
    featured: false,
    year: "2025",
    coverImage: DUMMY.project[10],
    screenshots: shots(4),
    overview: "HackKit bundles auth-free scaffolding, UI primitives and deploy scripts for hackathons.",
    problem: "Teams waste the first six hours of every hackathon on boilerplate.",
    solution: "A pre-wired template with routing, components, charts and one-command deploy.",
    features: [
      { title: "Instant scaffold", description: "Project running in under a minute." },
      { title: "UI primitives", description: "Cards, charts and forms ready to use." },
      { title: "Deploy script", description: "One command to a public URL." },
    ],
    technologies: stack(["React", "TypeScript", "Tailwind CSS"], ["Node.js"], [], [], ["Git", "Docker", "VS Code"]),
    architectureImage: DUMMY.architecture,
    contribution: ["Created the template, the component library and the deploy tooling."],
    challenges: ["Keeping the starter minimal while still genuinely useful."],
    outcome: ["Used by three teams across two hackathons."],
    githubUrl: "https://github.com/your-github-handle/hackkit",
    liveUrl: "https://hackkit.example.com",
  },
  {
    title: "EchoNotes",
    slug: "echonotes",
    tagline: "Lecture audio to structured notes",
    description: "Transcribes lectures and reorganises them into topic-wise revision notes.",
    category: "Other",
    featured: false,
    year: "2026",
    coverImage: DUMMY.project[11],
    screenshots: shots(5),
    overview: "EchoNotes converts long lecture recordings into structured, searchable study material.",
    problem: "Recorded lectures are impossible to revise from an hour before an exam.",
    solution: "Transcription plus topic segmentation and automatic summary and question generation.",
    features: [
      { title: "Transcription", description: "Accurate speech-to-text with speaker hints." },
      { title: "Topic segments", description: "Auto-split into revisable sections." },
      { title: "Question bank", description: "Generated practice questions per topic." },
    ],
    technologies: stack(["React", "Tailwind CSS"], ["FastAPI"], ["Python", "NumPy"], ["MongoDB"]),
    architectureImage: DUMMY.architecture,
    contribution: ["Built the segmentation logic and the notes reader interface."],
    challenges: ["Noisy classroom audio degrades transcription quality significantly."],
    outcome: ["Reduced revision prep time by roughly half in personal use."],
    githubUrl: "https://github.com/your-github-handle/echonotes",
    liveUrl: "https://echonotes.example.com",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
