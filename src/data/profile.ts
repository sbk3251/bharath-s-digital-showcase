import { RESUME_URL } from "./assets";
import portraitAsset from "@/assets/portrait.jpg.asset.json";

/** Single source of truth for identity + external links. Replace values only. */
export const profile = {
  name: "Bharath Kumar S.",
  shortName: "BK",
  role: "AI & Data Science Student | Developer | AI/ML Enthusiast",
  tagline: "AI & Data Science • Developer • Builder",
  intro:
    "I’m an Artificial Intelligence and Data Science student passionate about building intelligent, practical, and impactful solutions. I enjoy developing AI-powered applications, solving programming problems, exploring emerging technologies, and turning ideas into real-world products.",
  location: "Coimbatore, India",
  email: "bharathkumar@example.com", // dummy
  photo: DUMMY.portrait, // -> "/profile/portrait.jpg"
  resumeUrl: RESUME_URL,
  links: {
    linkedin: "https://www.linkedin.com/in/your-linkedin-handle", // dummy
    github: "https://github.com/your-github-handle", // dummy
  },
  highlights: [
    { label: "Current CGPA", value: "9.43", note: "B.Tech AI & Data Science" },
    { label: "Hackathons", value: "6+", note: "National & state level" },
    { label: "AI / ML Projects", value: "10+", note: "Shipped end-to-end" },
    { label: "Developer & Builder", value: "24/7", note: "Always prototyping" },
  ],
};

export const githubProfile = {
  username: "your-github-handle", // dummy
  url: profile.links.github,
  summary:
    "Open-source experiments, AI/ML prototypes and full-stack products. Most repositories start as hackathon builds and grow into complete case studies.",
  stats: { repositories: 38, contributions: 1240, followers: 180, stars: 260 },
  languages: [
    { name: "Python", share: 38 },
    { name: "TypeScript", share: 24 },
    { name: "JavaScript", share: 16 },
    { name: "Java", share: 12 },
    { name: "C++", share: 10 },
  ],
  repositories: [
    {
      name: "smartport-ai",
      description: "Port congestion forecasting and berth allocation engine.",
      language: "Python",
      stars: 84,
      forks: 21,
      url: "https://github.com/your-github-handle/smartport-ai",
    },
    {
      name: "agrimate",
      description: "Smart farming assistant with crop and disease intelligence.",
      language: "Python",
      stars: 62,
      forks: 15,
      url: "https://github.com/your-github-handle/agrimate",
    },
    {
      name: "jobguard-ai",
      description: "Fake job posting detection with explainable NLP scoring.",
      language: "TypeScript",
      stars: 47,
      forks: 9,
      url: "https://github.com/your-github-handle/jobguard-ai",
    },
    {
      name: "agentflow-ai",
      description: "Multi-agent business operating system with task routing.",
      language: "TypeScript",
      stars: 39,
      forks: 7,
      url: "https://github.com/your-github-handle/agentflow-ai",
    },
    {
      name: "dsa-notebook",
      description: "500+ solved DSA problems with patterns and notes.",
      language: "C++",
      stars: 120,
      forks: 33,
      url: "https://github.com/your-github-handle/dsa-notebook",
    },
    {
      name: "script2scene",
      description: "Turn screenplay text into storyboard scene visuals.",
      language: "Python",
      stars: 28,
      forks: 5,
      url: "https://github.com/your-github-handle/script2scene",
    },
  ],
};

export const linkedinProfile = {
  headline: "AI & Data Science Student | Developer | AI/ML Enthusiast",
  url: profile.links.linkedin,
  about:
    "I build AI-driven products end-to-end — from data pipelines and model training to polished interfaces. Currently pursuing B.Tech in Artificial Intelligence and Data Science, actively participating in hackathons and open to internship opportunities.",
  focus: [
    "Applied Machine Learning",
    "Full-stack product engineering",
    "Hackathons & rapid prototyping",
    "Data storytelling",
  ],
  openTo: ["Internships", "Placement opportunities", "Hackathon teams", "Open-source collaboration"],
};
