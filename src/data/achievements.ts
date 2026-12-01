export type AchievementTier = "Winner" | "Finalist" | "Participation";

export type Achievement = {
  id: string;
  title: string;
  event: string;
  tier: AchievementTier;
  position: string;
  summary: string;
  certificateUrl?: string;
};

export type ParticipationItem = {
  id: string;
  name: string;
  highlight: string;
  kind: "Hackathon" | "Paper Presentation";
};

export const achievementFilters: (AchievementTier | "All")[] = ["All", "Winner", "Finalist"];

export const achievements: Achievement[] = [
  {
    id: "creatathon",
    title: "Creatathon",
    event: "Internal College Hackathon",
    tier: "Winner",
    position: "WINNER",
    summary: "Won 1st place at the Creatathon internal college hackathon.",
    certificateUrl: "https://lnkd.in/p/g37sVTjf",
  },
  {
    id: "squidhack-26",
    title: "SquidHack’26",
    event: "Hackathon",
    tier: "Finalist",
    position: "Finalist",
    summary: "Reached the final round as a finalist team in SquidHack’26.",
    certificateUrl: "https://lnkd.in/p/gM2EHcED",
  },
  {
    id: "smartaithon-26",
    title: "SmartAithon’26",
    event: "Individual AI Hackathon",
    tier: "Finalist",
    position: "Finalist (Individual)",
    summary: "Selected as an individual finalist at SmartAithon’26.",
    certificateUrl: "https://lnkd.in/p/g2SmRZam",
  },
];

export const participationTrack: ParticipationItem[] = [
  {
    id: "adobe-26",
    name: "Adobe University Hackathon’26",
    highlight: "Cleared 2 rounds",
    kind: "Hackathon",
  },
  {
    id: "selfe",
    name: "SelfE Hackathon",
    highlight: "Top 7",
    kind: "Hackathon",
  },
  {
    id: "kone-26",
    name: "KONE Elevator Hackathon’26",
    highlight: "Participated",
    kind: "Hackathon",
  },
  {
    id: "brainwave-26",
    name: "Brainwave’26",
    highlight: "Participated",
    kind: "Hackathon",
  },
  {
    id: "nexara",
    name: "Nexara Paper Presentation",
    highlight: "Presented",
    kind: "Paper Presentation",
  },
  {
    id: "online-hackathons",
    name: "4 Online Hackathons",
    highlight: "Participated",
    kind: "Hackathon",
  },
];
