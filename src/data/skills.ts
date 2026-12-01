export type SkillCategory = {
  id: string;
  code: string;
  title: string;
  description: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    code: "01 // LANG",
    title: "Programming Languages",
    description: "Core systems, object-oriented, scripting, and web languages.",
    items: ["C", "C++", "Java", "Python", "JavaScript"],
  },
  {
    id: "frameworks",
    code: "02 // STACK",
    title: "Frameworks & Web",
    description: "Frontend interfaces, REST backends, and web standards.",
    items: ["React.js", "Spring Boot", "HTML", "CSS", "REST APIs"],
  },
  {
    id: "ai-spatial",
    code: "03 // AI & 3D",
    title: "AI, Vision & Spatial",
    description: "Computer vision detection, 3D rendering, and interactive GIS mapping.",
    items: ["YOLO11", "OpenCV", "Three.js", "Leaflet"],
  },
  {
    id: "databases",
    code: "04 // DATA",
    title: "Databases & Geospatial",
    description: "Relational and spatial storage for production and analytical apps.",
    items: ["MySQL", "SQLite", "PostGIS"],
  },
  {
    id: "tools",
    code: "05 // TOOLS",
    title: "Tools & Collaboration",
    description: "Version control, technical documentation, and UI prototyping.",
    items: ["Git", "GitHub", "MIT Confluence", "Figma", "Canva"],
  },
  {
    id: "concepts",
    code: "06 // CORE",
    title: "Core CS Foundations",
    description: "Problem-solving paradigms and maintainable software architecture.",
    items: ["DSA", "OOPS"],
  },
];

export const coreSkillTags = [
  "Python",
  "Java",
  "C++",
  "C",
  "JavaScript",
  "React.js",
  "Spring Boot",
  "YOLO11",
  "OpenCV",
  "Three.js",
  "Leaflet",
  "PostGIS",
  "MySQL",
  "SQLite",
  "DSA",
  "OOPS",
  "GitHub",
  "Figma",
];
