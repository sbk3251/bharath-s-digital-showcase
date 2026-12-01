export type TimelineEntry = {
  id: string;
  level: string;
  institution: string;
  field: string;
  period: string;
  score: string;
  detail: string;
};

export const academicTimeline: TimelineEntry[] = [
  {
    id: "college",
    level: "B.Tech — Artificial Intelligence and Data Science",
    institution: "Sri Eshwar College of Engineering",
    field: "Artificial Intelligence & Data Science",
    period: "2025 – 2029",
    score: "9.34 CGPA (II)",
    detail:
      "Pursuing undergraduate engineering in AI & Data Science while building computer vision, geospatial, and full-stack software systems.",
  },
  {
    id: "hslc",
    level: "HSLC (12th Standard)",
    institution: "Nachiar Vidyalayam Higher Secondary School",
    field: "Higher Secondary",
    period: "2024 – 2025",
    score: "94%",
    detail: "Completed Higher Secondary School Certificate with 94%.",
  },
  {
    id: "sslc",
    level: "SSLC (10th Standard)",
    institution: "Vivekananthaa Vithyalayaa Matric School",
    field: "Secondary School",
    period: "2022 – 2023",
    score: "91%",
    detail: "Completed Secondary School Leaving Certificate with 91%.",
  },
];

export const academicHighlights = [
  { label: "Degree", value: "B.Tech AI & DS", note: "2025 – 2029" },
  { label: "Current CGPA", value: "9.34", note: "Sri Eshwar College of Engineering" },
  { label: "HSLC Score", value: "94%", note: "Nachiar Vidyalayam (2024 – 2025)" },
  { label: "SSLC Score", value: "91%", note: "Vivekananthaa Vithyalayaa (2022 – 2023)" },
];

export const coreAcademicFocus = [
  {
    title: "Artificial Intelligence & Computer Vision",
    description:
      "Applying YOLO11 and OpenCV for real-world visual defect detection and risk analysis.",
  },
  {
    title: "Data Structures & Algorithms",
    description:
      "Consistent problem-solving across LeetCode, SkillRack, and CodeChef in C++ and Java.",
  },
  {
    title: "Object-Oriented Programming",
    description:
      "Structured software architecture using Java, C++, and Spring Boot backend services.",
  },
  {
    title: "Database Management Systems",
    description: "Relational and spatial data modeling across MySQL, SQLite, and PostGIS.",
  },
  {
    title: "Full Stack Web Engineering",
    description:
      "Building interactive React.js, JavaScript, and Spring Boot applications end to end.",
  },
  {
    title: "Design Thinking",
    description:
      "Structured problem framing and human-centered product iteration (NPTEL certified).",
  },
];
