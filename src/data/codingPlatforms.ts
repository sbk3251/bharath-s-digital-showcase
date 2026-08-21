export type PlatformStat = { label: string; value: string };

export type CodingPlatform = {
  id: string;
  platform: string;
  username: string;
  /** Replace with the real official profile URL. */
  profileUrl: string;
  /** Official platform logo (replaceable). */
  logo: string;
  accent: string;
  summary: string;
  stats: PlatformStat[];
  badges: string[];
  cta: string;
};

export const codingPlatforms: CodingPlatform[] = [
  {
    id: "leetcode",
    platform: "LeetCode",
    username: "your-leetcode-username",
    profileUrl: "https://leetcode.com/u/your-leetcode-username/",
    logo: "https://cdn.simpleicons.org/leetcode/FFA116",
    accent: "#FFA116",
    summary: "Daily problem solving with a focus on graphs, dynamic programming and greedy patterns.",
    stats: [
      { label: "Problems Solved", value: "520" },
      { label: "Easy", value: "210" },
      { label: "Medium", value: "255" },
      { label: "Hard", value: "55" },
      { label: "Rating", value: "1834" },
    ],
    badges: ["100 Days Badge", "Annual Badge 2025", "Top 12% Contest"],
    cta: "View My LeetCode Profile",
  },
  {
    id: "hackerrank",
    platform: "HackerRank",
    username: "your-hackerrank-username",
    profileUrl: "https://www.hackerrank.com/profile/your-hackerrank-username",
    logo: "https://cdn.simpleicons.org/hackerrank/00EA64",
    accent: "#00EA64",
    summary: "Skill certifications across problem solving, Python and SQL tracks.",
    stats: [
      { label: "Badges", value: "12" },
      { label: "Certificates", value: "5" },
      { label: "Skills", value: "Python, SQL, C++" },
    ],
    badges: ["5★ Problem Solving", "5★ Python", "4★ SQL", "4★ C++"],
    cta: "View My HackerRank Profile",
  },
  {
    id: "gfg",
    platform: "GeeksforGeeks",
    username: "your-gfg-username",
    profileUrl: "https://www.geeksforgeeks.org/user/your-gfg-username/",
    logo: "https://cdn.simpleicons.org/geeksforgeeks/2F8D46",
    accent: "#2F8D46",
    summary: "Structured DSA practice with topic-wise sheets and institute leaderboards.",
    stats: [
      { label: "Problems Solved", value: "340" },
      { label: "Coding Score", value: "1120" },
      { label: "Institute Rank", value: "#14" },
    ],
    badges: ["POTD Streak 90", "Institute Top 20"],
    cta: "View My GFG Profile",
  },
  {
    id: "codechef",
    platform: "CodeChef",
    username: "your-codechef-username",
    profileUrl: "https://www.codechef.com/users/your-codechef-username",
    logo: "https://cdn.simpleicons.org/codechef/5B4638",
    accent: "#B79A72",
    summary: "Rated contests every month, currently climbing towards 4 stars.",
    stats: [
      { label: "Rating", value: "1745" },
      { label: "Stars", value: "3★" },
      { label: "Problems Solved", value: "180" },
    ],
    badges: ["Div 2 Contender", "Contest Streak 10"],
    cta: "View My CodeChef Profile",
  },
  {
    id: "github",
    platform: "GitHub",
    username: "your-github-handle",
    profileUrl: "https://github.com/your-github-handle",
    logo: "https://cdn.simpleicons.org/github/FFFFFF",
    accent: "#E6E6E6",
    summary: "Where every project, experiment and hackathon build eventually lands.",
    stats: [
      { label: "Repositories", value: "38" },
      { label: "Contributions", value: "1,240" },
      { label: "Languages", value: "Python, TS, C++" },
    ],
    badges: ["Pull Shark", "Quickdraw", "Arctic Code Vault"],
    cta: "View My GitHub Profile",
  },
];
