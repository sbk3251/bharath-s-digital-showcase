export type CodingPlatform = {
  id: string;
  platform: string;
  solvedCount: string;
  metricLabel: string;
  focus: string;
  accentColor: string;
};

export const codingPlatforms: CodingPlatform[] = [
  {
    id: "skillrack",
    platform: "SkillRack",
    solvedCount: "1000+",
    metricLabel: "Problems Solved",
    focus: "Structured programming drills in C, C++, and Java.",
    accentColor: "#00E5FF",
  },
  {
    id: "leetcode",
    platform: "LeetCode",
    solvedCount: "100+",
    metricLabel: "Problems Solved",
    focus: "Data structures, algorithmic patterns, and interview problem-solving.",
    accentColor: "#6366F1",
  },
  {
    id: "codechef",
    platform: "CodeChef",
    solvedCount: "30+",
    metricLabel: "Problems Solved",
    focus: "Timed competitive coding and algorithmic implementation.",
    accentColor: "#A78BFA",
  },
];
