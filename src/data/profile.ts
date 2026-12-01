import { PROFILE_PHOTO_URL, RESUME_URL } from "./assets";

export type StatItem = {
  id: string;
  numericValue?: number;
  suffix?: string;
  displayValue: string;
  label: string;
  detail: string;
  accent: "cyan" | "indigo" | "violet";
};

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  period: string;
  productName: string;
  summary: string;
  highlights: string[];
  stack: string[];
  certificateUrl: string;
};

/** Single source of truth for verified identity, links and experience. */
export const profile = {
  name: "Bharath Kumar S",
  monogram: "BK",
  role: "AI & Data Science Student • Full Stack Developer",
  tagline: "Building intelligent systems that solve real-world problems.",
  educationSummary: "B.Tech — Artificial Intelligence and Data Science",
  college: "Sri Eshwar College of Engineering",
  academicDuration: "2025–2029",
  cgpa: "9.34",
  email: "bharathkumar.s2025aids@sece.ac.in",
  mailto: "mailto:bharathkumar.s2025aids@sece.ac.in",
  photo: PROFILE_PHOTO_URL,
  resumeUrl: RESUME_URL,
  links: {
    linkedin: "https://www.linkedin.com/in/bharath-kumar-sakthivel-b839a0381",
    github: "https://github.com/bharathkumar3251",
  },
};

/** Strictly verified statistics — never repeated with fake metrics. */
export const verifiedStats: StatItem[] = [
  {
    id: "cgpa",
    numericValue: 9.34,
    displayValue: "9.34",
    label: "CGPA",
    detail: "B.Tech AI & Data Science (II Sem)",
    accent: "cyan",
  },
  {
    id: "skillrack",
    numericValue: 1000,
    suffix: "+",
    displayValue: "1000+",
    label: "SkillRack Problems",
    detail: "Algorithmic & language practice",
    accent: "indigo",
  },
  {
    id: "leetcode",
    numericValue: 100,
    suffix: "+",
    displayValue: "100+",
    label: "LeetCode Problems",
    detail: "DSA & problem-solving",
    accent: "violet",
  },
  {
    id: "codechef",
    numericValue: 30,
    suffix: "+",
    displayValue: "30+",
    label: "CodeChef Problems",
    detail: "Competitive coding practice",
    accent: "cyan",
  },
  {
    id: "creatathon",
    displayValue: "Winner",
    label: "Creatathon Hackathon",
    detail: "Internal College Hackathon 1st Place",
    accent: "indigo",
  },
  {
    id: "finalists",
    numericValue: 2,
    displayValue: "2",
    label: "Hackathon Finalist",
    detail: "SquidHack’26 & SmartAithon’26",
    accent: "violet",
  },
];

export const internshipExperience: ExperienceItem[] = [
  {
    id: "swynex-2026",
    role: "Full Stack Development Intern",
    company: "SWYNEX Technologies",
    period: "19/11/2026 – 19/12/2026",
    productName: "NalamCamp",
    summary:
      "Built and deployed NalamCamp, a web application for checking medical camp posters and booking tokens, using JavaScript, Spring Boot, and MySQL.",
    highlights: [
      "Engineered the end-to-end web interface for browsing medical camp posters.",
      "Implemented token booking workflows backed by Spring Boot REST services.",
      "Modeled relational camp and token persistence using MySQL and deployed the application.",
    ],
    stack: ["JavaScript", "Spring Boot", "MySQL"],
    certificateUrl:
      "https://drive.google.com/file/d/1kQ6Mut6kkGQjMLrf0jfizKIQRYSqlmv-/view?usp=drivesdk",
  },
];

export const githubProfile = {
  username: "bharathkumar3251",
  url: profile.links.github,
  summary:
    "Public GitHub profile for AI/ML builds, computer vision systems, full-stack web applications, and academic engineering work.",
  focusAreas: [
    "Computer Vision & Predictive Inspection (HydroVision AI)",
    "Operational Analytics & Web Platforms (SmartPort AI)",
    "Full Stack Java & JavaScript Engineering (Spring Boot, React.js)",
  ],
};

export const linkedinProfile = {
  headline: "B.Tech AI & Data Science Student | Full Stack Developer | Hackathon Winner",
  url: profile.links.linkedin,
  summary:
    "Pursuing B.Tech in Artificial Intelligence and Data Science at Sri Eshwar College of Engineering (2025–2029, 9.34 CGPA) with full-stack internship experience at SWYNEX Technologies.",
  focus: [
    "Artificial Intelligence & Computer Vision",
    "Full Stack Web Development (React.js & Spring Boot)",
    "Geospatial & 3D Data Visualization",
    "Hackathons & Rapid Prototyping",
  ],
  openTo: [
    "AI / ML & Full Stack Internships",
    "Hackathon Collaborations",
    "Software Engineering Roles",
  ],
};
