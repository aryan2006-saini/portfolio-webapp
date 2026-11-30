export type ProfileSource = "live" | "fallback" | "linked";

export type LanguageShare = {
  name: string;
  percent: number;
  color: string;
};

export type RecentRepo = {
  name: string;
  url: string;
  language: string;
  stars: number;
  updatedAt: string;
};

export type BaseProfile = {
  platform: string;
  username: string;
  handle: string;
  url: string;
  source: ProfileSource;
  sourceLabel: string;
  error?: string;
};

export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

export type GitHubProfile = BaseProfile & {
  kind: "github";
  avatarUrl: string;
  stats: {
    repos: number;
    followers: number;
    following: number;
    stars: number;
    forks: number;
  };
  languages: LanguageShare[];
  recentRepos: RecentRepo[];
  /** Last 12 months of the contribution calendar; absent when unavailable. */
  contributions?: { total: number; days: ContributionDay[] };
};

export type ServiceStatus = {
  name: string;
  url: string;
  /** online: answered; sleeping: free host is waking up (slow); offline: error. */
  status: "online" | "sleeping" | "offline";
  latencyMs: number | null;
  checkedAt: string;
};

export type LeetCodeProfile = BaseProfile & {
  kind: "leetcode";
  avatarUrl?: string;
  realName?: string;
  stats: {
    total: number;
    ranking: number | null;
    acceptanceRate: number;
    easy: { solved: number; total: number };
    medium: { solved: number; total: number };
    hard: { solved: number; total: number };
  };
};

export type GfgProfile = BaseProfile & {
  kind: "gfg";
  stats: {
    solved: number;
    score: number;
    streak: number;
    monthlyScore: number;
    instituteRank?: string;
  };
};

export type LinkedInProfile = BaseProfile & {
  kind: "linkedin";
  headline: string;
  connections: string;
};

export type ProfilesApiResponse = {
  generatedAt: string;
  profiles: {
    github: GitHubProfile;
    leetcode: LeetCodeProfile;
    gfg: GfgProfile;
    linkedin: LinkedInProfile;
  };
  services?: ServiceStatus[];
};
