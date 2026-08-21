export type SkillGroup = {
  id: string;
  title: string;
  description: string;
  items: string[];
};

export const languages = [
  {
    name: "C",
    level: "Foundations",
    description: "Memory, pointers and systems-level thinking behind everything I write.",
  },
  {
    name: "C++",
    level: "Competitive",
    description: "STL-heavy problem solving and algorithm implementation for contests.",
  },
  {
    name: "Java",
    level: "OOP",
    description: "Object-oriented design, collections and clean class architecture.",
  },
  {
    name: "Python",
    level: "Primary",
    description: "Daily driver for machine learning, data work and backend services.",
  },
  {
    name: "JavaScript",
    level: "Product",
    description: "Interfaces, tooling and full-stack product work with the modern web.",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Interfaces that feel fast, accessible and considered.",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    description: "APIs and services that hold real product logic.",
    items: ["Python", "FastAPI", "Flask", "Node.js"],
  },
  {
    id: "aiml",
    title: "AI / ML",
    description: "From notebooks and experiments to deployed inference.",
    items: ["NumPy", "Pandas", "Scikit-learn", "TensorFlow", "XGBoost"],
  },
  {
    id: "database",
    title: "Database",
    description: "Modelling and querying data at product scale.",
    items: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    id: "tools",
    title: "Tools",
    description: "The workflow around shipping software.",
    items: ["Git", "GitHub", "VS Code", "Figma", "Docker"],
  },
];

export const featuredSkills = [
  "C",
  "C++",
  "Java",
  "Python",
  "JavaScript",
  "React",
  "FastAPI",
  "Machine Learning",
  "Git",
  "GitHub",
];
