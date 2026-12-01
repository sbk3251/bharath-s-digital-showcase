export type CertificateCategory = "Academic & Industry" | "Hackathon" | "Internship";

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: CertificateCategory;
  note: string;
  verificationUrl?: string;
};

export const certificateCategories: (CertificateCategory | "All")[] = [
  "All",
  "Academic & Industry",
  "Internship",
  "Hackathon",
];

export const certificates: Certificate[] = [
  {
    id: "nptel-design-thinking",
    title: "Design Thinking Primer A",
    issuer: "NPTEL",
    year: "2026",
    category: "Academic & Industry",
    note: "Certification in human-centered problem framing and iterative solution design.",
  },
  {
    id: "oracle-java-dbms",
    title: "Java Programming, Database Management System",
    issuer: "Oracle Academy",
    year: "2026",
    category: "Academic & Industry",
    note: "Verified coursework covering Java OOP foundations and relational database management.",
  },
  {
    id: "swynex-internship-cert",
    title: "Full Stack Development Internship",
    issuer: "SWYNEX Technologies",
    year: "2026",
    category: "Internship",
    note: "Completed internship building and deploying NalamCamp (JavaScript, Spring Boot, MySQL).",
    verificationUrl:
      "https://drive.google.com/file/d/1kQ6Mut6kkGQjMLrf0jfizKIQRYSqlmv-/view?usp=drivesdk",
  },
  {
    id: "creatathon-cert",
    title: "Creatathon — Winner",
    issuer: "Internal College Hackathon",
    year: "2026",
    category: "Hackathon",
    note: "First place hackathon winning credential.",
    verificationUrl: "https://lnkd.in/p/g37sVTjf",
  },
  {
    id: "squidhack-cert",
    title: "SquidHack’26 — Finalist",
    issuer: "SquidHack’26",
    year: "2026",
    category: "Hackathon",
    note: "Finalist recognition credential.",
    verificationUrl: "https://lnkd.in/p/gM2EHcED",
  },
  {
    id: "smartaithon-cert",
    title: "SmartAithon’26 — Finalist (Individual)",
    issuer: "SmartAithon’26",
    year: "2026",
    category: "Hackathon",
    note: "Individual finalist recognition credential.",
    verificationUrl: "https://lnkd.in/p/g2SmRZam",
  },
];
