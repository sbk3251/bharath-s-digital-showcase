import { DUMMY } from "./assets";

export type AchievementType = "Hackathon" | "Competition" | "Recognition" | "Workshop";

export type Achievement = {
  id: string;
  title: string;
  event: string;
  organizer: string;
  date: string;
  type: AchievementType;
  position: string;
  summary: string;
  details: string[];
  /** Replace with /achievements/achievement-01/photo-1.jpg */
  photos: string[];
  /** Replace with /achievements/achievement-01/certificate.jpg */
  certificate: string;
};

export const achievementTypes: (AchievementType | "All")[] = [
  "All",
  "Hackathon",
  "Competition",
  "Recognition",
  "Workshop",
];

export const achievements: Achievement[] = [
  {
    id: "ach-01",
    title: "First Prize — National AI Hackathon",
    event: "AI for Bharat Hackathon 2026",
    organizer: "National Innovation Council",
    date: "Mar 2026",
    type: "Hackathon",
    position: "Winner",
    summary:
      "Built SmartPort AI in 36 hours — a congestion forecasting and berth allocation engine for busy ports.",
    details: [
      "Led a team of four across model, API and dashboard work.",
      "Delivered a working forecasting demo with live data replay.",
      "Judged first out of 180 participating teams.",
    ],
    photos: [DUMMY.event[0], DUMMY.event[1]],
    certificate: DUMMY.certificate[0],
  },
  {
    id: "ach-02",
    title: "Runner-up — Smart Agriculture Challenge",
    event: "AgriTech Innovate 2026",
    organizer: "State Agricultural University",
    date: "Feb 2026",
    type: "Hackathon",
    position: "2nd Place",
    summary: "AGRIMATE, a low-bandwidth farming assistant with disease detection from a phone photo.",
    details: [
      "Trained a leaf-disease classifier reaching 93% validation accuracy.",
      "Designed an offline-friendly interface for rural connectivity.",
    ],
    photos: [DUMMY.event[2], DUMMY.event[3]],
    certificate: DUMMY.certificate[1],
  },
  {
    id: "ach-03",
    title: "Top 10 Finalist — Data Science Sprint",
    event: "DataVerse National Sprint",
    organizer: "Analytics Society of India",
    date: "Dec 2025",
    type: "Competition",
    position: "Finalist",
    summary: "Forecasting competition on retail demand data with a 48-hour submission window.",
    details: [
      "Ensembled gradient boosting with seasonal decomposition features.",
      "Placed 8th of 640 submissions on the private leaderboard.",
    ],
    photos: [DUMMY.event[4], DUMMY.event[5]],
    certificate: DUMMY.certificate[2],
  },
  {
    id: "ach-04",
    title: "Best Student Innovator",
    event: "Department Tech Summit",
    organizer: "Sri Eshwar College of Engineering",
    date: "Nov 2025",
    type: "Recognition",
    position: "Awarded",
    summary: "Recognised for consistent project work and contribution to the department AI club.",
    details: [
      "Mentored juniors through a beginner machine-learning track.",
      "Presented three shipped projects to an industry panel.",
    ],
    photos: [DUMMY.event[6], DUMMY.event[7]],
    certificate: DUMMY.certificate[3],
  },
  {
    id: "ach-05",
    title: "Deep Learning Bootcamp Completion",
    event: "Applied Deep Learning Bootcamp",
    organizer: "IIT Research Park",
    date: "Aug 2025",
    type: "Workshop",
    position: "Completed",
    summary: "Two-week intensive on modern architectures, training tricks and deployment.",
    details: [
      "Built and deployed an image classification service as the capstone.",
      "Hands-on sessions on transformers and transfer learning.",
    ],
    photos: [DUMMY.event[8], DUMMY.event[9]],
    certificate: DUMMY.certificate[4],
  },
  {
    id: "ach-06",
    title: "Third Prize — Code Sprint",
    event: "Inter-College Code Sprint",
    organizer: "Coimbatore Tech Consortium",
    date: "Jun 2025",
    type: "Competition",
    position: "3rd Place",
    summary: "Competitive programming contest across four rounds of algorithmic problems.",
    details: [
      "Solved 7 of 9 problems within the contest window.",
      "Fastest submission on the graph problem set.",
    ],
    photos: [DUMMY.event[1], DUMMY.event[3]],
    certificate: DUMMY.certificate[5],
  },
];
