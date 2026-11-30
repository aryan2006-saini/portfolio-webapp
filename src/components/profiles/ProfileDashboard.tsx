'use client';

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  Clock3,
  GitFork,
  RefreshCw,
  ShieldCheck,
  Star,
  TrendingUp,
  Users,
} from 'lucide-react';
import { CODING_PROFILES, PERSONAL } from '@/lib/constants';
import { fetchProfiles } from '@/hooks/useProfiles';
import type {
  ContributionDay,
  GfgProfile,
  GitHubProfile,
  LanguageShare,
  LeetCodeProfile,
  LinkedInProfile,
  ProfilesApiResponse,
  ProfileSource,
  RecentRepo,
  ServiceStatus,
} from '@/lib/profile-types';
import {
  GithubIcon,
  LeetCodeIcon,
  LinkedinIcon,
} from '@/components/ui/icons';

const fallbackData: ProfilesApiResponse = {
  generatedAt: new Date().toISOString(),
  profiles: {
    github: {
      kind: 'github',
      platform: CODING_PROFILES.github.platform,
      username: CODING_PROFILES.github.username,
      handle: CODING_PROFILES.github.handle,
      url: CODING_PROFILES.github.url,
      source: 'fallback',
      sourceLabel: CODING_PROFILES.github.statusNote,
      avatarUrl: PERSONAL.avatar,
      stats: {
        repos: CODING_PROFILES.github.stats.repos,
        followers: CODING_PROFILES.github.stats.followers,
        following: 0,
        stars: CODING_PROFILES.github.stats.stars,
        forks: 0,
      },
      languages: CODING_PROFILES.github.languages.map((language) => ({
        ...language,
      })),
      recentRepos: [],
    },
    leetcode: {
      kind: 'leetcode',
      platform: CODING_PROFILES.leetcode.platform,
      username: CODING_PROFILES.leetcode.username,
      handle: CODING_PROFILES.leetcode.handle,
      url: CODING_PROFILES.leetcode.url,
      source: 'fallback',
      sourceLabel: CODING_PROFILES.leetcode.statusNote,
      stats: {
        total: CODING_PROFILES.leetcode.stats.total,
        ranking: CODING_PROFILES.leetcode.stats.ranking,
        acceptanceRate: 0,
        easy: { ...CODING_PROFILES.leetcode.stats.easy },
        medium: { ...CODING_PROFILES.leetcode.stats.medium },
        hard: { ...CODING_PROFILES.leetcode.stats.hard },
      },
    },
    gfg: {
      kind: 'gfg',
      platform: CODING_PROFILES.gfg.platform,
      username: CODING_PROFILES.gfg.username,
      handle: CODING_PROFILES.gfg.handle,
      url: CODING_PROFILES.gfg.url,
      source: 'fallback',
      sourceLabel: CODING_PROFILES.gfg.statusNote,
      stats: { ...CODING_PROFILES.gfg.stats },
    },
    linkedin: {
      kind: 'linkedin',
      platform: CODING_PROFILES.linkedin.platform,
      username: CODING_PROFILES.linkedin.username,
      handle: CODING_PROFILES.linkedin.handle,
      url: CODING_PROFILES.linkedin.url,
      source: 'linked',
      sourceLabel: CODING_PROFILES.linkedin.statusNote,
      headline: CODING_PROFILES.linkedin.headline,
      connections: CODING_PROFILES.linkedin.connections,
    },
  },
};

const sourceTone: Record<
  ProfileSource,
  { label: string; className: string; dot: string }
> = {
  live: {
    label: 'Live',
    className: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-700 dark:text-emerald-300',
    dot: 'bg-emerald-300',
  },
  fallback: {
    label: 'Fallback',
    className: 'border-amber-400/25 bg-amber-400/10 text-amber-700 dark:text-amber-300',
    dot: 'bg-amber-300',
  },
  linked: {
    label: 'Linked',
    className: 'border-hl/25 bg-hl/10 text-hl',
    dot: 'bg-hl',
  },
};

function formatNumber(value: number | null | undefined) {
  if (value === null || value === undefined) return '--';
  return new Intl.NumberFormat('en-US', { notation: 'compact' }).format(value);
}

function formatTime(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Just now';

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

function generateHeatmapData(count: number, seed: number, intensity: number) {
  const cells: number[] = [];
  let state = seed;
  const boost = Math.min(4, Math.max(1, Math.round(intensity / 50)));

  for (let i = 0; i < count; i += 1) {
    state = (state * 9301 + 49297) % 233280;
    cells.push(Math.min(4, state % (boost + 2)));
  }

  return cells;
}

function useAnimatedCounter(target: number, isInView: boolean) {
  const spring = useSpring(0, { stiffness: 65, damping: 18 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    spring.set(isInView ? target : 0);
  }, [isInView, spring, target]);

  useEffect(() => {
    return spring.on('change', (value) => {
      setDisplay(Math.round(value));
    });
  }, [spring]);

  return display;
}

function AnimatedNumber({
  value,
  isInView,
  suffix = '',
  format = false,
}: {
  value: number;
  isInView: boolean;
  suffix?: string;
  format?: boolean;
}) {
  const display = useAnimatedCounter(value, isInView);
  const formatted = format ? new Intl.NumberFormat('en-US').format(display) : display;
  return (
    <>
      {formatted}
      {suffix}
    </>
  );
}

function SourceBadge({
  source,
  label,
}: {
  source: ProfileSource;
  label: string;
}) {
  const tone = sourceTone[source];

  return (
    <span
      title={label}
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9px] font-mono uppercase tracking-[1px] ${tone.className}`}
    >
      <span className={`h-1 w-1 rounded-full ${tone.dot}`} />
      {tone.label}
    </span>
  );
}

function DashboardCard({
  children,
  accent,
  index,
  profileUrl,
  source,
  sourceLabel,
  error,
}: {
  children: React.ReactNode;
  accent: string;
  index: number;
  profileUrl: string;
  source: ProfileSource;
  sourceLabel: string;
  error?: string;
}) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const smoothX = useSpring(rotateX, { stiffness: 160, damping: 20 });
  const smoothY = useSpring(rotateY, { stiffness: 160, damping: 20 });
  const background = useTransform(
    [glowX, glowY],
    ([x, y]) =>
      `radial-gradient(420px circle at ${x}% ${y}%, ${accent}20, transparent 58%)`
  );

  const handleMove = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      rotateY.set((x - 0.5) * 8);
      rotateX.set((0.5 - y) * 8);
      glowX.set(x * 100);
      glowY.set(y * 100);
    },
    [glowX, glowY, rotateX, rotateY]
  );

  const reset = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
  }, [rotateX, rotateY]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 34, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{
        rotateX: smoothX,
        rotateY: smoothY,
        transformPerspective: 900,
        transformStyle: 'preserve-3d',
      }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-panel min-w-0"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px opacity-80"
        style={{
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        }}
      />

      <div className="relative z-10 flex flex-1 flex-col gap-4 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <SourceBadge source={source} label={sourceLabel} />
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open live profile"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-fg/[0.04] text-muted transition-all hover:-translate-y-0.5 hover:border-hl/40 hover:bg-hl/10 hover:text-hl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hl/70"
          >
            <ArrowUpRight size={16} />
          </a>
        </div>
        {children}
        {error && (
          <div className="mt-auto flex items-start gap-2 rounded-xl border border-amber-400/15 bg-amber-400/[0.06] p-3 text-xs leading-relaxed text-amber-700 dark:text-amber-300/80">
            <AlertCircle size={14} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>
    </motion.article>
  );
}

function ProgressRing({
  value,
  maxValue,
  label,
  color,
  isInView,
}: {
  value: number;
  maxValue: number;
  label: string;
  color: string;
  isInView: boolean;
}) {
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const progress = maxValue > 0 ? Math.min(100, (value / maxValue) * 100) : 0;
  const offset = circumference - (circumference * progress) / 100;

  return (
    <div className="relative grid h-20 w-20 shrink-0 place-items-center">
      <svg width="80" height="80" viewBox="0 0 80 80" className="-rotate-90">
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="6"
        />
        <motion.circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          stroke={color}
          strokeLinecap="round"
          strokeWidth="6"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: isInView ? offset : circumference }}
          transition={{ duration: 1.45, ease: 'easeOut', delay: 0.3 }}
          style={{ filter: `drop-shadow(0 0 8px ${color}70)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-lg font-bold text-fg">
          <AnimatedNumber value={value} isInView={isInView} />
        </span>
        <span className="text-[9px] uppercase tracking-[1.5px] text-subtle">
          {label}
        </span>
      </div>
    </div>
  );
}

function StatTile({
  icon: Icon,
  label,
  value,
  color,
  isInView,
  suffix = '',
  format = false,
}: {
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
  label: string;
  value: number;
  color: string;
  isInView: boolean;
  suffix?: string;
  format?: boolean;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <div className="flex items-center gap-1">
        <Icon size={11} style={{ color }} />
        <span className="text-[9px] uppercase tracking-[1px] text-subtle font-mono font-medium">
          {label}
        </span>
      </div>
      <div className="text-sm font-bold text-fg leading-none">
        <AnimatedNumber value={value} isInView={isInView} suffix={suffix} format={format} />
      </div>
    </div>
  );
}

function AnimatedBar({
  label,
  value,
  total,
  color,
  isInView,
  delay = 0,
}: {
  label: string;
  value: number;
  total: number;
  color: string;
  isInView: boolean;
  delay?: number;
}) {
  const percentage = total > 0 ? Math.min(100, (value / total) * 100) : 0;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-muted">{label}</span>
        <span className="text-subtle">
          <AnimatedNumber value={value} isInView={isInView} />/{formatNumber(total)}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-fg/[0.06]">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}, ${color}99)`,
            boxShadow: `0 0 16px ${color}55`,
          }}
          initial={{ width: 0 }}
          animate={{ width: isInView ? `${percentage}%` : 0 }}
          transition={{ duration: 1.3, ease: 'easeOut', delay }}
        />
      </div>
    </div>
  );
}

function LanguageBreakdown({
  languages,
  isInView,
}: {
  languages: LanguageShare[];
  isInView: boolean;
}) {
  return (
    <div className="space-y-3">
      <div className="flex h-2.5 overflow-hidden rounded-full bg-fg/[0.06]">
        {languages.map((language, index) => (
          <motion.div
            key={language.name}
            style={{ backgroundColor: language.color }}
            initial={{ width: 0 }}
            animate={{ width: isInView ? `${language.percent}%` : 0 }}
            transition={{ duration: 1.15, delay: 0.35 + index * 0.08 }}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-1.5">
        {languages.map((language) => (
          <span
            key={language.name}
            className="inline-flex items-center gap-1.5 text-[11px] text-muted"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: language.color }}
            />
            {language.name}
            <span className="text-subtle">{language.percent}%</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function ActivityHeatmap({
  color,
  isInView,
  seed,
  intensity,
}: {
  color: string;
  isInView: boolean;
  seed: number;
  intensity: number;
}) {
  const heatmap = useMemo(
    () => generateHeatmapData(100, seed, intensity),
    [intensity, seed]
  );

  return (
    <div
      className="grid gap-[3px]"
      style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(12px, 1fr))' }}
      aria-hidden
    >
      {heatmap.map((level, index) => (
        <motion.span
          key={index}
          className="aspect-square rounded-[3px]"
          style={{ backgroundColor: color }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isInView ? 0.06 + level * 0.18 : 0 }}
          transition={{ duration: 0.28, delay: 0.55 + index * 0.004 }}
        />
      ))}
    </div>
  );
}

function RecentRepoList({ repos }: { repos: RecentRepo[] }) {
  if (repos.length === 0) {
    return (
      <div className="rounded-xl border border-line bg-fg/[0.03] p-3 text-xs leading-relaxed text-subtle">
        Recent repositories will appear here when the GitHub API responds.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {repos.slice(0, 3).map((repo) => (
        <a
          key={repo.url}
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/repo flex items-center justify-between gap-3 rounded-xl border border-line bg-fg/[0.03] px-3 py-2 transition-all hover:border-fg/[0.12] hover:bg-fg/[0.055] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hl/70"
        >
          <span className="min-w-0">
            <span className="block truncate text-xs font-semibold text-fg">
              {repo.name}
            </span>
            <span className="block text-[10px] text-subtle">
              {repo.language} - {formatTime(repo.updatedAt)}
            </span>
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] text-subtle">
            <Star size={11} />
            {repo.stars}
          </span>
        </a>
      ))}
    </div>
  );
}

function GitHubCard({
  profile,
  isInView,
}: {
  profile: GitHubProfile;
  isInView: boolean;
}) {
  const color = '#c9d1d9';

  return (
    <DashboardCard
      accent={color}
      index={0}
      profileUrl={profile.url}
      source={profile.source}
      sourceLabel={profile.sourceLabel}
      error={profile.error}
    >
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-fg/[0.06] text-fg">
          <GithubIcon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-fg">{profile.platform}</h3>
          <p className="truncate text-xs text-subtle">{profile.handle}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <ProgressRing
          value={profile.stats.repos}
          maxValue={Math.max(20, profile.stats.repos)}
          label="Repos"
          color={color}
          isInView={isInView}
        />
        <div className="flex flex-col gap-1.5 flex-1 min-w-0 bg-fg/[0.015] border border-fg/[0.04] rounded-lg p-2.5">
          <StatTile icon={Star} label="Stars" value={profile.stats.stars} color="#facc15" isInView={isInView} />
          <StatTile icon={Users} label="Followers" value={profile.stats.followers} color="#22c55e" isInView={isInView} />
          <StatTile icon={GitFork} label="Forks" value={profile.stats.forks} color="#a78bfa" isInView={isInView} />
        </div>
      </div>

      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-[1.8px] text-subtle">
          Language mix
        </p>
        <LanguageBreakdown languages={profile.languages} isInView={isInView} />
      </div>

      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-[1.8px] text-subtle">
          Recently updated
        </p>
        <RecentRepoList repos={profile.recentRepos} />
      </div>
    </DashboardCard>
  );
}

function LeetCodeCard({
  profile,
  isInView,
}: {
  profile: LeetCodeProfile;
  isInView: boolean;
}) {
  const color = '#ffa116';
  const milestone = Math.max(300, profile.stats.total);

  return (
    <DashboardCard
      accent={color}
      index={1}
      profileUrl={profile.url}
      source={profile.source}
      sourceLabel={profile.sourceLabel}
      error={profile.error}
    >
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-[#ffa116]/10 text-[#ffa116]">
          <LeetCodeIcon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-fg">{profile.platform}</h3>
          <p className="truncate text-xs text-subtle">{profile.handle}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <ProgressRing
          value={profile.stats.total}
          maxValue={milestone}
          label="Solved"
          color={color}
          isInView={isInView}
        />
        <div className="flex flex-col gap-1 flex-1 min-w-0 bg-fg/[0.015] border border-fg/[0.04] rounded-lg p-2">
          <StatTile icon={TrendingUp} label="Rank" value={profile.stats.ranking ?? 0} color={color} isInView={isInView} format={true} />
          <StatTile icon={ShieldCheck} label="Accept" value={profile.stats.acceptanceRate} suffix="%" color="#22c55e" isInView={isInView} />
          <StatTile icon={Activity} label="Easy" value={profile.stats.easy.solved} color="#22c55e" isInView={isInView} />
          <StatTile icon={Activity} label="Medium" value={profile.stats.medium.solved} color="#f59e0b" isInView={isInView} />
          <StatTile icon={Activity} label="Hard" value={profile.stats.hard.solved} color="#ef4444" isInView={isInView} />
        </div>
      </div>

      <div className="space-y-3">
        <AnimatedBar
          label="Easy"
          value={profile.stats.easy.solved}
          total={profile.stats.easy.total}
          color="#22c55e"
          isInView={isInView}
          delay={0.2}
        />
        <AnimatedBar
          label="Medium"
          value={profile.stats.medium.solved}
          total={profile.stats.medium.total}
          color="#f59e0b"
          isInView={isInView}
          delay={0.32}
        />
        <AnimatedBar
          label="Hard"
          value={profile.stats.hard.solved}
          total={profile.stats.hard.total}
          color="#ef4444"
          isInView={isInView}
          delay={0.44}
        />
      </div>

      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-[1.8px] text-subtle">
          Solve signal
        </p>
        <ActivityHeatmap
          color={color}
          isInView={isInView}
          seed={113}
          intensity={profile.stats.total}
        />
      </div>
    </DashboardCard>
  );
}

function GfgIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12.03 5.35c2.13 0 3.93.82 5.18 2.15l-1.48 1.5a5.1 5.1 0 0 0-3.67-1.51c-2.25 0-4.01 1.47-4.48 3.48h9.92v2.07H7.58c.47 2.01 2.23 3.48 4.48 3.48 1.46 0 2.69-.5 3.67-1.51l1.48 1.5c-1.25 1.33-3.05 2.15-5.18 2.15-3.86 0-6.85-2.86-6.85-6.65s2.99-6.65 6.85-6.65Zm-8.2 5.62h1.61v2.07H3.83v-2.07Zm14.73 0h1.61v2.07h-1.61v-2.07Z" />
    </svg>
  );
}

function GfgCard({
  profile,
  isInView,
}: {
  profile: GfgProfile;
  isInView: boolean;
}) {
  const color = '#2f8d46';
  const solvedTarget = Math.max(100, profile.stats.solved);

  return (
    <DashboardCard
      accent={color}
      index={2}
      profileUrl={profile.url}
      source={profile.source}
      sourceLabel={profile.sourceLabel}
      error={profile.error}
    >
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-[#2f8d46]/10 text-[#2f8d46]">
          <GfgIcon />
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-fg">{profile.platform}</h3>
          <p className="truncate text-xs text-subtle">{profile.handle}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <ProgressRing
          value={profile.stats.solved}
          maxValue={solvedTarget}
          label="Solved"
          color={color}
          isInView={isInView}
        />
        <div className="flex flex-col gap-1.5 flex-1 min-w-0 bg-fg/[0.015] border border-fg/[0.04] rounded-lg p-2.5">
          <StatTile icon={TrendingUp} label="Score" value={profile.stats.score} color="#86efac" isInView={isInView} />
          <StatTile icon={Activity} label="Streak" value={profile.stats.streak} color="#facc15" isInView={isInView} />
          <StatTile icon={Clock3} label="Monthly" value={profile.stats.monthlyScore} color="#38bdf8" isInView={isInView} />
        </div>
      </div>

      <div className="space-y-3">
        <AnimatedBar
          label="Problem practice"
          value={profile.stats.solved}
          total={solvedTarget}
          color={color}
          isInView={isInView}
          delay={0.22}
        />
        <AnimatedBar
          label="Coding score"
          value={profile.stats.score}
          total={Math.max(500, profile.stats.score)}
          color="#86efac"
          isInView={isInView}
          delay={0.34}
        />
      </div>

      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-[1.8px] text-subtle">
          Practice texture
        </p>
        <ActivityHeatmap
          color={color}
          isInView={isInView}
          seed={271}
          intensity={profile.stats.solved}
        />
      </div>
    </DashboardCard>
  );
}

function LinkedInCard({
  profile,
  isInView,
}: {
  profile: LinkedInProfile;
  isInView: boolean;
}) {
  const color = '#0a66c2';
  const skills = ['Java', 'Python', 'FastAPI', 'React.js', 'SQL'];

  return (
    <DashboardCard
      accent={color}
      index={3}
      profileUrl={profile.url}
      source={profile.source}
      sourceLabel={profile.sourceLabel}
    >
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-[#0a66c2]/10 text-[#0a66c2]">
          <LinkedinIcon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-fg">{profile.platform}</h3>
          <p className="truncate text-xs text-subtle">{profile.handle}</p>
        </div>
      </div>

      <div className="flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0.84, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, type: 'spring' }}
          className="relative h-16 w-16 rounded-full p-[2px]"
          style={{ background: `linear-gradient(135deg, ${color}, #22d3ee)` }}
        >
          <img
            src={PERSONAL.avatar}
            alt={PERSONAL.name}
            className="h-full w-full rounded-full border-2 border-[#0d1117] object-cover"
          />
          <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-[#0d1117] bg-emerald-400" />
        </motion.div>
        <h4 className="mt-3 text-sm font-semibold text-fg">{PERSONAL.name}</h4>
        <p className="mt-2 max-w-[250px] text-xs leading-relaxed text-muted">
          {profile.headline}
        </p>
      </div>

      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-[1.8px] text-subtle">
          Resume-aligned skills
        </p>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <motion.span
              key={skill}
              className="rounded-full border px-2.5 py-1 text-[11px] font-medium"
              style={{
                color,
                borderColor: `${color}4d`,
                backgroundColor: `${color}1a`,
              }}
              initial={{ opacity: 0, scale: 0.84 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: 0.45 + index * 0.05 }}
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>

      <div className="mt-auto rounded-xl border border-line bg-panel p-4">
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-fg">
          <ShieldCheck size={15} className="text-hl" />
          Public profile linked
        </div>
        <p className="text-xs leading-relaxed text-subtle">
          LinkedIn profile data is linked live. Follower and connection counts
          require authenticated LinkedIn API access, so this card avoids
          inventing private stats.
        </p>
      </div>
    </DashboardCard>
  );
}

const HEAT_COLORS = ['color-mix(in srgb, var(--fg) 9%, transparent)', '#0e4429', '#006d32', '#26a641', '#39d353'];

/** GitHub-style calendar: one column per week, Sunday at the top. */
function ContributionHeatmap({
  contributions,
  isInView,
}: {
  contributions?: { total: number; days: ContributionDay[] };
  isInView: boolean;
}) {
  const weeks = useMemo(() => {
    if (!contributions) return [];
    const columns: (ContributionDay | null)[][] = [];
    let week: (ContributionDay | null)[] = [];
    const firstWeekday = new Date(`${contributions.days[0]?.date}T00:00:00Z`).getUTCDay();
    for (let i = 0; i < firstWeekday; i += 1) week.push(null);
    for (const day of contributions.days) {
      week.push(day);
      if (week.length === 7) {
        columns.push(week);
        week = [];
      }
    }
    if (week.length) columns.push(week);
    return columns;
  }, [contributions]);

  const busiest = useMemo(
    () =>
      contributions?.days.reduce(
        (best, day) => (day.count > best.count ? day : best),
        { date: '', count: 0, level: 0 } as ContributionDay
      ),
    [contributions]
  );

  return (
    <motion.div
      className="rounded-2xl border border-line bg-panel p-5 lg:col-span-3"
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[1.8px] text-subtle">
            GitHub contributions · last 12 months
          </p>
          <p className="mt-1 text-2xl font-bold text-fg">
            {contributions ? contributions.total.toLocaleString() : '—'}
            <span className="ml-2 text-sm font-normal text-muted">contributions</span>
          </p>
        </div>
        {busiest && busiest.count > 0 && (
          <p className="text-xs text-muted">
            Busiest day: <span className="text-fg">{busiest.count}</span> on{' '}
            {new Date(`${busiest.date}T00:00:00Z`).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              timeZone: 'UTC',
            })}
          </p>
        )}
      </div>

      {weeks.length === 0 ? (
        <p className="rounded-xl border border-line bg-fg/[0.03] p-3 text-xs text-subtle">
          The contribution calendar will appear here when the GitHub data responds.
        </p>
      ) : (
        <div className="overflow-x-auto pb-1">
          <div
            className="flex gap-[3px]"
            role="img"
            aria-label={`${contributions?.total ?? 0} GitHub contributions in the last 12 months`}
          >
            {weeks.map((week, w) => (
              <div key={w} className="flex flex-col gap-[3px]">
                {week.map((day, d) =>
                  day ? (
                    <span
                      key={day.date}
                      title={`${day.count} on ${day.date}`}
                      className="block h-[11px] w-[11px] rounded-[2px]"
                      style={{ backgroundColor: HEAT_COLORS[day.level] }}
                    />
                  ) : (
                    <span key={`empty-${d}`} className="block h-[11px] w-[11px]" />
                  )
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-3 flex items-center justify-end gap-1.5 text-[10px] text-subtle">
        Less
        {HEAT_COLORS.map((color) => (
          <span
            key={color}
            aria-hidden="true"
            className="block h-[10px] w-[10px] rounded-[2px]"
            style={{ backgroundColor: color }}
          />
        ))}
        More
      </div>
    </motion.div>
  );
}

const SERVICE_LABEL: Record<ServiceStatus['status'], { text: string; dot: string; tone: string }> = {
  online: { text: 'Online', dot: 'bg-emerald-400', tone: 'text-emerald-700 dark:text-emerald-300' },
  sleeping: { text: 'Waking up (free hosting)', dot: 'bg-amber-400', tone: 'text-amber-700 dark:text-amber-300' },
  offline: { text: 'Offline', dot: 'bg-rose-400', tone: 'text-rose-700 dark:text-rose-300' },
};

function ServicesCard({
  services,
  isInView,
}: {
  services?: ServiceStatus[];
  isInView: boolean;
}) {
  return (
    <motion.div
      className="flex flex-col gap-4 rounded-2xl border border-line bg-panel p-5"
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <p className="text-[10px] font-medium uppercase tracking-[1.8px] text-subtle">
        Deployed projects
      </p>
      {(services ?? []).length === 0 && (
        <p className="text-xs text-subtle">Checking deployed projects…</p>
      )}
      {(services ?? []).map((service) => {
        const label = SERVICE_LABEL[service.status];
        return (
          <a
            key={service.name}
            href={service.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-line bg-fg/[0.03] p-4 transition-all hover:border-fg/[0.14] hover:bg-fg/[0.055] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hl/70"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-fg">{service.name}</span>
              <ArrowUpRight
                size={14}
                className="text-subtle transition-colors group-hover:text-hl"
              />
            </div>
            <p className={`mt-2 flex items-center gap-2 text-xs ${label.tone}`}>
              <span
                className={`h-2 w-2 rounded-full ${label.dot} ${service.status === 'online' ? 'animate-pulse' : ''}`}
                aria-hidden="true"
              />
              {label.text}
              {service.latencyMs !== null && (
                <span className="text-subtle">· {service.latencyMs} ms</span>
              )}
            </p>
            <p className="mt-1 text-[11px] text-subtle">
              RAG document assistant · health check from this site
            </p>
          </a>
        );
      })}
    </motion.div>
  );
}

const AUTO_REFRESH_MS = 5 * 60 * 1000;
const noopSubscribe = () => () => {};

export default function ProfileDashboard() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [data, setData] = useState<ProfilesApiResponse>(fallbackData);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // True only in the browser, so times render in the visitor's locale without a hydration mismatch.
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  // Every state change here happens after the request settles, never synchronously.
  const applyResult = useCallback((request: Promise<ProfilesApiResponse>) => {
    return request
      .then((payload) => {
        setData(payload);
        setError(null);
      })
      .catch((requestError) => {
        setError(
          requestError instanceof Error ? requestError.message : 'Unable to refresh profile data'
        );
        setData((current) => ({ ...fallbackData, generatedAt: current.generatedAt }));
      })
      .finally(() => {
        setLoading(false);
        setRefreshing(false);
      });
  }, []);

  const loadProfiles = useCallback(
    (isRefresh = false) => {
      if (isRefresh) setRefreshing(true);
      return applyResult(fetchProfiles());
    },
    [applyResult]
  );

  useEffect(() => {
    applyResult(fetchProfiles());
    // Keep the numbers current while the page stays open.
    const timer = window.setInterval(() => loadProfiles(true), AUTO_REFRESH_MS);
    return () => window.clearInterval(timer);
  }, [applyResult, loadProfiles]);

  const liveCount = useMemo(
    () =>
      Object.values(data.profiles).filter((profile) => profile.source === 'live')
        .length,
    [data]
  );

  return (
    <section
      id="profiles"
      ref={sectionRef}
      className="section-shell overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-1/4 h-80 w-80 rounded-full bg-[#ffa116]/[0.035] blur-[120px]" />
        <div className="absolute bottom-1/4 right-0 h-80 w-80 rounded-full bg-[#0077b5]/[0.035] blur-[120px]" />
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2f8d46]/[0.025] blur-[150px]" />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-hl">
              <span aria-hidden className="mr-2 text-subtle">{'//'}</span>
              Live stats
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-fg sm:text-5xl">
              Where I code, <span className="text-hl">updated live.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              Pulled from GitHub, LeetCode and GeeksforGeeks as you load the page, and refreshed
              every five minutes.
            </p>
          </div>

          <div className="mx-auto flex w-full max-w-sm flex-col gap-3 lg:mx-0 lg:w-auto">
            <div
              className="rounded-2xl border border-line bg-panel px-4 py-3 text-left"
              aria-live="polite"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[1.8px] text-subtle">
                    Sources live
                  </p>
                  <p className="text-sm font-semibold text-fg">
                    {loading ? 'Syncing...' : `${liveCount}/4 updated`}
                  </p>
                </div>
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-hl/10 text-hl">
                  <Activity size={18} />
                </div>
              </div>
              <p className="mt-2 text-[11px] text-subtle">
                Last checked {mounted ? formatTime(data.generatedAt) : '...'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => loadProfiles(true)}
              disabled={refreshing || loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-hl/20 bg-hl/10 px-4 py-3 text-sm font-semibold text-hl transition-all hover:-translate-y-0.5 hover:border-hl/50 hover:bg-hl/15 disabled:cursor-wait disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hl/70"
            >
              <RefreshCw
                size={16}
                className={refreshing || loading ? 'animate-spin' : ''}
              />
              Refresh live stats
            </button>
          </div>
        </motion.div>

        {error && (
          <div className="mb-6 rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3 text-sm text-amber-700 dark:text-amber-300">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          <GitHubCard profile={data.profiles.github} isInView={isInView} />
          <LeetCodeCard profile={data.profiles.leetcode} isInView={isInView} />
          <GfgCard profile={data.profiles.gfg} isInView={isInView} />
          <LinkedInCard profile={data.profiles.linkedin} isInView={isInView} />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-4">
          <ContributionHeatmap
            contributions={data.profiles.github.contributions}
            isInView={isInView}
          />
          <ServicesCard services={data.services} isInView={isInView} />
        </div>

        <motion.div
          className="mx-auto mt-16 h-px w-full max-w-2xl"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)',
          }}
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1.3, delay: 0.8 }}
        />
      </div>
    </section>
  );
}
