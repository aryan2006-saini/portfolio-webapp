import { CODING_PROFILES, PERSONAL } from "@/lib/constants";
import type {
  ContributionDay,
  GfgProfile,
  GitHubProfile,
  LanguageShare,
  LeetCodeProfile,
  LinkedInProfile,
  ProfilesApiResponse,
  RecentRepo,
  ServiceStatus,
} from "@/lib/profile-types";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const REQUEST_TIMEOUT_MS = 5500;

// Unauthenticated GitHub allows 60 requests an hour per server IP, so the whole
// payload is reused for a few minutes and a token is used when one is configured.
const CACHE_TTL_MS = 5 * 60 * 1000;
let cachedPayload: { at: number; payload: ProfilesApiResponse } | null = null;

function githubHeaders(): Record<string, string> {
  const token = process.env.GITHUB_TOKEN;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

const LANGUAGE_COLORS: Record<string, string> = {
  Java: "#b07219",
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#563d7c",
  "Jupyter Notebook": "#DA5B0B",
};

type GitHubUserApi = {
  avatar_url?: string;
  public_repos?: number;
  followers?: number;
  following?: number;
};

type GitHubRepoApi = {
  name: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at?: string;
  fork?: boolean;
};

type LeetCodeApiResponse = {
  data?: {
    matchedUser?: {
      username: string;
      profile?: {
        realName?: string;
        ranking?: number;
        userAvatar?: string;
      };
      submitStatsGlobal?: {
        acSubmissionNum?: {
          difficulty: "All" | "Easy" | "Medium" | "Hard";
          count: number;
          submissions: number;
        }[];
      };
    } | null;
  };
  errors?: { message?: string }[];
};

type GfgProfileApi = {
  totalProblemsSolved?: number;
  codingScore?: number;
  currentStreak?: string | number;
  monthlyScore?: number;
  instituteRank?: string;
};

type GfgLegacyApi = {
  totalSolved?: string | number;
  overallScore?: string | number;
  streak?: string | number;
  monthlyScore?: string | number;
  rank?: string;
  error?: string;
};

function fallbackGithub(error?: string): GitHubProfile {
  const github = CODING_PROFILES.github;

  return {
    kind: "github",
    platform: github.platform,
    username: github.username,
    handle: github.handle,
    url: github.url,
    source: "fallback",
    sourceLabel: "Resume-backed fallback",
    error,
    avatarUrl: PERSONAL.avatar,
    stats: {
      repos: github.stats.repos,
      followers: github.stats.followers,
      following: 0,
      stars: github.stats.stars,
      forks: 0,
    },
    languages: github.languages.map((language) => ({ ...language })),
    recentRepos: [],
  };
}

function fallbackLeetCode(error?: string): LeetCodeProfile {
  const leetcode = CODING_PROFILES.leetcode;

  return {
    kind: "leetcode",
    platform: leetcode.platform,
    username: leetcode.username,
    handle: leetcode.handle,
    url: leetcode.url,
    source: "fallback",
    sourceLabel: "Resume-backed fallback",
    error,
    stats: {
      total: leetcode.stats.total,
      ranking: leetcode.stats.ranking,
      acceptanceRate: 0,
      easy: { ...leetcode.stats.easy },
      medium: { ...leetcode.stats.medium },
      hard: { ...leetcode.stats.hard },
    },
  };
}

function fallbackGfg(error?: string): GfgProfile {
  const gfg = CODING_PROFILES.gfg;

  return {
    kind: "gfg",
    platform: gfg.platform,
    username: gfg.username,
    handle: gfg.handle,
    url: gfg.url,
    source: "fallback",
    sourceLabel: "Public profile link",
    error,
    stats: { ...gfg.stats },
  };
}

function linkedInProfile(): LinkedInProfile {
  const linkedin = CODING_PROFILES.linkedin;

  return {
    kind: "linkedin",
    platform: linkedin.platform,
    username: linkedin.username,
    handle: linkedin.handle,
    url: linkedin.url,
    source: "linked",
    sourceLabel: "Live public profile link",
    headline: linkedin.headline,
    connections: linkedin.connections,
  };
}

function asNumber(value: unknown, fallback = 0) {
  const parsed =
    typeof value === "number" ? value : Number.parseInt(String(value ?? ""), 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      ...init,
      cache: "no-store",
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        "User-Agent": "aryan-portfolio-next",
        ...(init?.headers ?? {}),
      },
    });

    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}`);
    }

    return (await response.json()) as T;
  } finally {
    clearTimeout(timeout);
  }
}

function getLanguageShares(repos: GitHubRepoApi[]): LanguageShare[] {
  const counts = new Map<string, number>();

  repos
    .filter((repo) => !repo.fork)
    .forEach((repo) => {
      const language = repo.language ?? "Other";
      counts.set(language, (counts.get(language) ?? 0) + 1);
    });

  const total = Array.from(counts.values()).reduce((sum, count) => sum + count, 0);

  if (total === 0) {
    return CODING_PROFILES.github.languages.map((language) => ({ ...language }));
  }

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({
      name,
      percent: Math.max(4, Math.round((count / total) * 100)),
      color: LANGUAGE_COLORS[name] ?? "#94a3b8",
    }));
}

function getRecentRepos(repos: GitHubRepoApi[]): RecentRepo[] {
  return repos
    .filter((repo) => !repo.fork)
    .sort(
      (a, b) =>
        new Date(b.pushed_at ?? b.updated_at).getTime() -
        new Date(a.pushed_at ?? a.updated_at).getTime()
    )
    .slice(0, 4)
    .map((repo) => ({
      name: repo.name,
      url: repo.html_url,
      language: repo.language ?? "Mixed",
      stars: repo.stargazers_count,
      updatedAt: repo.pushed_at ?? repo.updated_at,
    }));
}

type ContributionsApi = {
  total?: { lastYear?: number };
  contributions?: { date: string; count: number; level: number }[];
};

/** GitHub has no public REST endpoint for the contribution calendar; this open API reads it. */
async function getContributions(
  username: string
): Promise<GitHubProfile["contributions"]> {
  try {
    const data = await fetchJson<ContributionsApi>(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`
    );
    const days: ContributionDay[] = (data.contributions ?? []).map((day) => ({
      date: day.date,
      count: day.count,
      level: Math.min(4, Math.max(0, day.level)) as ContributionDay["level"],
    }));
    if (days.length === 0) return undefined;
    const total =
      data.total?.lastYear ?? days.reduce((sum, day) => sum + day.count, 0);
    return { total, days };
  } catch {
    return undefined;
  }
}

async function getGitHubProfile(): Promise<GitHubProfile> {
  const github = CODING_PROFILES.github;
  const contributionsRequest = getContributions(github.username);

  try {
    const [user, repos, contributions] = await Promise.all([
      fetchJson<GitHubUserApi>(`https://api.github.com/users/${github.username}`, {
        headers: githubHeaders(),
      }),
      fetchJson<GitHubRepoApi[]>(
        `https://api.github.com/users/${github.username}/repos?per_page=100&sort=updated`,
        { headers: githubHeaders() }
      ),
      contributionsRequest,
    ]);

    return {
      kind: "github",
      platform: github.platform,
      username: github.username,
      handle: github.handle,
      url: github.url,
      source: "live",
      sourceLabel: "Live GitHub REST API",
      avatarUrl: user.avatar_url ?? PERSONAL.avatar,
      stats: {
        repos: user.public_repos ?? github.stats.repos,
        followers: user.followers ?? github.stats.followers,
        following: user.following ?? 0,
        stars: repos.reduce((sum, repo) => sum + repo.stargazers_count, 0),
        forks: repos.reduce((sum, repo) => sum + repo.forks_count, 0),
      },
      languages: getLanguageShares(repos),
      recentRepos: getRecentRepos(repos),
      contributions,
    };
  } catch (error) {
    return {
      ...fallbackGithub(error instanceof Error ? error.message : "GitHub unavailable"),
      contributions: await contributionsRequest,
    };
  }
}

async function getLeetCodeProfile(): Promise<LeetCodeProfile> {
  const leetcode = CODING_PROFILES.leetcode;

  try {
    const response = await fetchJson<LeetCodeApiResponse>("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `
          query userProfile($username: String!) {
            matchedUser(username: $username) {
              username
              profile {
                realName
                ranking
                userAvatar
              }
              submitStatsGlobal {
                acSubmissionNum {
                  difficulty
                  count
                  submissions
                }
              }
            }
          }
        `,
        variables: { username: leetcode.username },
      }),
    });

    const matchedUser = response.data?.matchedUser;
    if (!matchedUser) {
      throw new Error(response.errors?.[0]?.message ?? "LeetCode user not found");
    }

    const submissions = matchedUser.submitStatsGlobal?.acSubmissionNum ?? [];
    const byDifficulty = new Map(submissions.map((item) => [item.difficulty, item]));
    const all = byDifficulty.get("All");
    const easy = byDifficulty.get("Easy");
    const medium = byDifficulty.get("Medium");
    const hard = byDifficulty.get("Hard");
    const accepted = all?.count ?? leetcode.stats.total;
    const totalSubmissions = all?.submissions ?? accepted;
    const acceptanceRate =
      totalSubmissions > 0 ? Math.round((accepted / totalSubmissions) * 100) : 0;

    return {
      kind: "leetcode",
      platform: leetcode.platform,
      username: matchedUser.username,
      handle: leetcode.handle,
      url: leetcode.url,
      source: "live",
      sourceLabel: "Live LeetCode GraphQL",
      avatarUrl: matchedUser.profile?.userAvatar,
      realName: matchedUser.profile?.realName,
      stats: {
        total: accepted,
        ranking: matchedUser.profile?.ranking ?? leetcode.stats.ranking,
        acceptanceRate,
        easy: {
          solved: easy?.count ?? leetcode.stats.easy.solved,
          total: leetcode.stats.easy.total,
        },
        medium: {
          solved: medium?.count ?? leetcode.stats.medium.solved,
          total: leetcode.stats.medium.total,
        },
        hard: {
          solved: hard?.count ?? leetcode.stats.hard.solved,
          total: leetcode.stats.hard.total,
        },
      },
    };
  } catch (error) {
    return fallbackLeetCode(
      error instanceof Error ? error.message : "LeetCode unavailable"
    );
  }
}

function isGfgLegacyApi(
  result: GfgProfileApi | GfgLegacyApi
): result is GfgLegacyApi {
  return "totalSolved" in result || "overallScore" in result;
}

/**
 * GeeksforGeeks has no public API, but its profile page embeds the profile as JSON.
 * Read the few numbers we need from that JSON, next to the user's own record.
 */
async function getGfgFromProfilePage(username: string): Promise<GfgProfileApi> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(`https://www.geeksforgeeks.org/profile/${username}`, {
      cache: "no-store",
      signal: controller.signal,
      headers: {
        Accept: "text/html",
        "User-Agent": "Mozilla/5.0 (compatible; aryan-portfolio-next)",
      },
    });
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);

    const html = (await response.text()).replace(/\\"/g, '"');
    const anchor = html.indexOf('"total_problems_solved":');
    if (anchor === -1) throw new Error("GFG profile data not found");
    const record = html.slice(Math.max(0, anchor - 1500), anchor + 1500);
    const read = (key: string) => {
      const match = record.match(new RegExp(`"${key}":(\\d+)`));
      return match ? Number(match[1]) : undefined;
    };

    return {
      totalProblemsSolved: read("total_problems_solved"),
      codingScore: read("score"),
      monthlyScore: read("monthly_score"),
      currentStreak: read("pod_solved_current_streak") ?? 0,
    };
  } finally {
    clearTimeout(timeout);
  }
}

async function getGfgProfile(): Promise<GfgProfile> {
  const gfg = CODING_PROFILES.gfg;

  try {
    const pageRequest = getGfgFromProfilePage(gfg.username);
    const profileRequest = fetchJson<GfgProfileApi>(
      `https://gfg-stats.tashif.codes/${gfg.username}/profile`
    );
    const legacyRequest = fetchJson<GfgLegacyApi>(
      `https://geeks-for-geeks-api.vercel.app/${gfg.username}`
    );

    const result = await Promise.any([pageRequest, profileRequest, legacyRequest]);

    if (isGfgLegacyApi(result) && result.error) {
      throw new Error(result.error);
    }

    const solved = isGfgLegacyApi(result)
      ? result.totalSolved
      : result.totalProblemsSolved;
    const score = isGfgLegacyApi(result)
      ? result.overallScore
      : result.codingScore;
    const streak = isGfgLegacyApi(result)
      ? result.streak
      : result.currentStreak;
    const instituteRank = isGfgLegacyApi(result)
      ? result.rank
      : result.instituteRank;

    return {
      kind: "gfg",
      platform: gfg.platform,
      username: gfg.username,
      handle: gfg.handle,
      url: gfg.url,
      source: "live",
      sourceLabel: "Live public GFG stats",
      stats: {
        solved: asNumber(solved, gfg.stats.solved),
        score: asNumber(score, gfg.stats.score),
        streak: asNumber(streak, gfg.stats.streak),
        monthlyScore: asNumber(result.monthlyScore, gfg.stats.monthlyScore),
        instituteRank,
      },
    };
  } catch (error) {
    return fallbackGfg(error instanceof Error ? error.message : "GFG unavailable");
  }
}

/** Ping a deployed project's health endpoint so visitors see whether the demo is up. */
async function checkService(name: string, url: string, healthUrl: string): Promise<ServiceStatus> {
  const started = Date.now();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(healthUrl, { cache: "no-store", signal: controller.signal });
    return {
      name,
      url,
      status: response.ok ? "online" : "offline",
      latencyMs: Date.now() - started,
      checkedAt: new Date().toISOString(),
    };
  } catch (error) {
    // Render's free plan sleeps when idle; a timed-out request is the host waking up.
    const timedOut = error instanceof Error && error.name === "AbortError";
    return {
      name,
      url,
      status: timedOut ? "sleeping" : "offline",
      latencyMs: null,
      checkedAt: new Date().toISOString(),
    };
  } finally {
    clearTimeout(timeout);
  }
}

export async function GET() {
  if (cachedPayload && Date.now() - cachedPayload.at < CACHE_TTL_MS) {
    return Response.json(cachedPayload.payload, {
      headers: { "Cache-Control": "public, max-age=60" },
    });
  }

  const [github, leetcode, gfg, documind] = await Promise.all([
    getGitHubProfile(),
    getLeetCodeProfile(),
    getGfgProfile(),
    checkService(
      "DocuMind",
      "https://documind-twp8.onrender.com/",
      "https://documind-twp8.onrender.com/api/health"
    ),
  ]);

  const payload: ProfilesApiResponse = {
    generatedAt: new Date().toISOString(),
    profiles: {
      github,
      leetcode,
      gfg,
      linkedin: linkedInProfile(),
    },
    services: [documind],
  };
  cachedPayload = { at: Date.now(), payload };

  return Response.json(payload, {
    headers: { "Cache-Control": "public, max-age=60" },
  });
}
