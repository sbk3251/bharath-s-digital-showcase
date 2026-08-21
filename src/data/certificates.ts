import { DUMMY } from "./assets";

export type CertificateCategory = "Programming" | "AI/ML" | "Web Development" | "Data Science" | "Other";

export type Certificate = {
  id: string;
  title: string;
  organization: string;
  date: string;
  category: CertificateCategory;
  /** Replace with /certificates/<file>.jpg */
  image: string;
  verificationUrl: string;
};

export const certificateCategories: (CertificateCategory | "All")[] = [
  "All",
  "Programming",
  "AI/ML",
  "Web Development",
  "Data Science",
  "Other",
];

export const certificates: Certificate[] = [
  {
    id: "cert-01",
    title: "Problem Solving (Advanced)",
    organization: "HackerRank",
    date: "Mar 2026",
    category: "Programming",
    image: DUMMY.certificate[0],
    verificationUrl: "https://example.com/verify/cert-01",
  },
  {
    id: "cert-02",
    title: "Machine Learning Specialization",
    organization: "DeepLearning.AI",
    date: "Jan 2026",
    category: "AI/ML",
    image: DUMMY.certificate[1],
    verificationUrl: "https://example.com/verify/cert-02",
  },
  {
    id: "cert-03",
    title: "Full-Stack Web Development",
    organization: "Meta",
    date: "Nov 2025",
    category: "Web Development",
    image: DUMMY.certificate[2],
    verificationUrl: "https://example.com/verify/cert-03",
  },
  {
    id: "cert-04",
    title: "Data Analysis with Python",
    organization: "IBM SkillsBuild",
    date: "Sep 2025",
    category: "Data Science",
    image: DUMMY.certificate[3],
    verificationUrl: "https://example.com/verify/cert-04",
  },
  {
    id: "cert-05",
    title: "Python (Basic) Certification",
    organization: "HackerRank",
    date: "Aug 2025",
    category: "Programming",
    image: DUMMY.certificate[4],
    verificationUrl: "https://example.com/verify/cert-05",
  },
  {
    id: "cert-06",
    title: "Deep Learning with TensorFlow",
    organization: "Coursera",
    date: "Jul 2025",
    category: "AI/ML",
    image: DUMMY.certificate[5],
    verificationUrl: "https://example.com/verify/cert-06",
  },
  {
    id: "cert-07",
    title: "SQL for Data Science",
    organization: "Google Cloud",
    date: "Jun 2025",
    category: "Data Science",
    image: DUMMY.certificate[1],
    verificationUrl: "https://example.com/verify/cert-07",
  },
  {
    id: "cert-08",
    title: "Responsive Web Design",
    organization: "freeCodeCamp",
    date: "Apr 2025",
    category: "Web Development",
    image: DUMMY.certificate[2],
    verificationUrl: "https://example.com/verify/cert-08",
  },
  {
    id: "cert-09",
    title: "Design Thinking Workshop",
    organization: "NPTEL",
    date: "Feb 2025",
    category: "Other",
    image: DUMMY.certificate[0],
    verificationUrl: "https://example.com/verify/cert-09",
  },
];
