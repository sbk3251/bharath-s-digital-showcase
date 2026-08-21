import { DUMMY } from "./assets";

export type TimelineEntry = {
  id: string;
  level: string;
  institution: string;
  field: string;
  period: string;
  score: string;
  detail: string;
  points: string[];
};

export const academicTimeline: TimelineEntry[] = [
  {
    id: "school-10",
    level: "10th Standard",
    institution: "Sri Vidya Matriculation Hr. Sec. School", // dummy
    field: "State Board",
    period: "2020 – 2021",
    score: "91% · 454 / 500",
    detail: "Built the fundamentals — mathematics, science and my first lines of code.",
    points: [
      "School topper in Mathematics",
      "First exposure to programming through a computer club",
      "Science exhibition finalist",
    ],
  },
  {
    id: "school-12",
    level: "12th Standard",
    institution: "Sri Vidya Matriculation Hr. Sec. School", // dummy
    field: "Computer Science with Mathematics",
    period: "2022 – 2023",
    score: "94% · 562 / 600",
    detail: "Chose Computer Science and started self-learning Python and web basics.",
    points: [
      "Top 5 in school for Computer Science",
      "Completed first personal projects in Python",
      "Cleared engineering counselling with a top-tier rank",
    ],
  },
  {
    id: "college",
    level: "B.Tech",
    institution: "Sri Eshwar College of Engineering",
    field: "Artificial Intelligence & Data Science",
    period: "2025 – 2029",
    score: "CGPA 9.43",
    detail:
      "Deep-diving into machine learning, data engineering and product development while competing in hackathons.",
    points: [
      "Consistent department rank holder",
      "Active member of the AI & coding club",
      "Multiple hackathon finals and a first prize",
    ],
  },
];

export const academicHighlights = [
  { label: "10th Percentage", value: "91%", note: "454 / 500" },
  { label: "12th Percentage", value: "94%", note: "562 / 600" },
  { label: "Current CGPA", value: "9.43", note: "Up to latest semester" },
  { label: "Degree", value: "B.Tech AI & DS", note: "2025 – 2029" },
];

export const areasOfStudy = [
  {
    title: "Artificial Intelligence",
    description: "Search, reasoning, knowledge representation and modern agentic systems.",
  },
  {
    title: "Machine Learning",
    description: "Supervised, unsupervised and ensemble methods with real datasets.",
  },
  {
    title: "Data Science",
    description: "Data wrangling, feature engineering, visualization and statistical inference.",
  },
  {
    title: "Data Structures & Algorithms",
    description: "Problem solving across arrays, graphs, trees, DP and complexity analysis.",
  },
  {
    title: "Object-Oriented Programming",
    description: "Design principles, SOLID, and clean abstractions in Java and C++.",
  },
  {
    title: "Database Management Systems",
    description: "Relational modelling, normalization, SQL optimization and NoSQL stores.",
  },
  {
    title: "Web Development",
    description: "Modern frontend engineering with React plus API design on the backend.",
  },
  {
    title: "Mathematics for Data Science",
    description: "Linear algebra, probability, calculus and optimization foundations.",
  },
];

/** Replace with real campus / academic photos in public/academics/ */
export const academicGallery = DUMMY.campus.map((src, i) => ({
  src,
  alt: `Campus and academic life photo ${i + 1}`,
}));
