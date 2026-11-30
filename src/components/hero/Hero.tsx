'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LeetCodeIcon, LinkedinIcon } from '@/components/ui/icons';
import SkillLogo from '@/components/ui/SkillLogo';
import { useProfiles } from '@/hooks/useProfiles';
import { PERSONAL, RESUME_PDF_PATH, SOCIAL_LINKS, STARTUP } from '@/lib/constants';
import { RESUME } from '@/lib/resume';

const tile = (i: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay: 0.08 * i },
});

function LiveDot() {
  return (
    <span className="relative flex h-2 w-2" aria-label="live">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
    </span>
  );
}

function StatTile({
  i,
  label,
  value,
  source,
  live,
}: {
  i: number;
  label: string;
  value: string;
  source: string;
  live: boolean;
}) {
  return (
    <motion.div {...tile(i)} className="tile flex flex-col justify-between gap-6 p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">{label}</p>
        {live && <LiveDot />}
      </div>
      <div>
        <p className="font-display text-4xl font-bold tracking-tight text-fg">{value}</p>
        <p className="mt-1 text-xs text-subtle">{source}</p>
      </div>
    </motion.div>
  );
}

const SKILLS = RESUME.skills.flatMap((group) => group.items);

export default function Hero() {
  const { data, loading } = useProfiles();
  const p = data?.profiles;
  const documind = data?.services?.find((s) => s.name === 'DocuMind');
  const pending = loading && !data ? '…' : '—';

  return (
    <section id="hero" className="relative pb-16 pt-24 sm:pt-28">
      <div className="section-container">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {/* Intro */}
          <motion.div
            {...tile(0)}
            className="tile grid items-center gap-10 p-7 sm:col-span-2 sm:p-10 lg:col-span-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 lg:p-14"
          >
            {/* Portrait: first on phones, on the right from lg up */}
            <div className="relative mx-auto w-fit lg:order-2 lg:mx-0">
              <div
                aria-hidden
                className="absolute -inset-3 rounded-full border border-dashed border-hl/50 motion-safe:animate-[spin_40s_linear_infinite]"
              />
              <div className="relative h-52 w-52 overflow-hidden rounded-full ring-4 ring-accent sm:h-64 sm:w-64 lg:h-80 lg:w-80">
                <Image
                  src="/aryan.jpg"
                  alt={`Portrait of ${PERSONAL.name}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 320px, 256px"
                  className="object-cover"
                />
              </div>
              <p className="absolute -bottom-2 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-panel px-3.5 py-1.5 text-xs text-muted shadow-sm">
                <MapPin size={12} className="text-hl" /> {PERSONAL.location}
              </p>
            </div>

            <div className="flex flex-col gap-10 lg:order-1">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
              {PERSONAL.status}
            </p>
            <div>
              <h1 className="font-display text-6xl font-bold leading-[0.9] tracking-tight text-fg sm:text-7xl xl:text-8xl">
                Aryan
                <br />
                Saini<span className="text-hl">.</span>
              </h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
                Full-stack &amp; AI engineer and co-founder of{' '}
                <a
                  href={STARTUP.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-fg underline decoration-hl decoration-2 underline-offset-4"
                >
                  {STARTUP.name}
                </a>
                . I ship React, React Native and FastAPI products, and RAG systems that cite their
                sources.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#work" className="btn-primary">
                See my work <ArrowRight size={16} />
              </a>
              <a href={RESUME_PDF_PATH} download="Aryan_Saini_Resume.pdf" className="btn-outline">
                <Download size={16} /> Resume
              </a>
            </div>
            </div>
          </motion.div>

          {/* Live stats */}
          <StatTile
            i={2}
            label="LeetCode"
            value={p ? p.leetcode.stats.total.toLocaleString() : pending}
            source="problems solved"
            live={p?.leetcode.source === 'live'}
          />
          <StatTile
            i={3}
            label="GitHub"
            value={p?.github.contributions ? p.github.contributions.total.toLocaleString() : pending}
            source="contributions this year"
            live={Boolean(p?.github.contributions)}
          />
          <StatTile
            i={4}
            label="GeeksforGeeks"
            value={p ? p.gfg.stats.solved.toLocaleString() : pending}
            source={p ? `problems · score ${p.gfg.stats.score}` : 'problems solved'}
            live={p?.gfg.source === 'live'}
          />
          <StatTile
            i={5}
            label="DocuMind demo"
            value={
              documind
                ? documind.status === 'online'
                  ? 'Online'
                  : documind.status === 'sleeping'
                    ? 'Waking'
                    : 'Down'
                : pending
            }
            source={
              documind?.latencyMs != null ? `health check · ${documind.latencyMs} ms` : 'health check'
            }
            live={documind?.status === 'online'}
          />

          {/* BaalKavach */}
          <motion.a
            {...tile(6)}
            href="#startup"
            className="tile tile-hover group flex flex-col justify-between gap-8 bg-accent p-7 sm:col-span-2 lg:col-span-3"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
                Now building
              </p>
              <ArrowUpRight
                size={22}
                className="text-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-ink sm:text-4xl">
                {STARTUP.name}
              </p>
              <p className="mt-2 max-w-md text-sm text-ink/80">
                Co-Founder &amp; Tech Lead · school-bus journey safety, live tracking and alerts
                for parents · {STARTUP.domain}
              </p>
            </div>
          </motion.a>

          {/* Socials */}
          <motion.div {...tile(8)} className="tile flex flex-col justify-between gap-6 p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
              Find me on
            </p>
            <ul className="space-y-1">
              {[
                { href: SOCIAL_LINKS.github.url, label: 'GitHub', Icon: GithubIcon },
                { href: SOCIAL_LINKS.linkedin.url, label: 'LinkedIn', Icon: LinkedinIcon },
                { href: SOCIAL_LINKS.leetcode.url, label: 'LeetCode', Icon: LeetCodeIcon },
              ].map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-10 items-center justify-between gap-3 text-fg transition-colors hover:text-hl"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Icon className="h-4 w-4" /> {label}
                    </span>
                    <ArrowUpRight size={15} className="text-subtle group-hover:text-hl" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={SOCIAL_LINKS.email.url}
                  className="group flex min-h-10 items-center justify-between gap-3 text-fg transition-colors hover:text-hl"
                >
                  <span className="inline-flex items-center gap-3">
                    <Mail size={16} /> Email
                  </span>
                  <ArrowUpRight size={15} className="text-subtle group-hover:text-hl" />
                </a>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Tech arsenal ticker */}
      <div className="mt-10 border-y border-line py-5">
        <p className="section-container mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
          Tech arsenal
        </p>
        <div className="marquee overflow-hidden" aria-label={`Skills: ${SKILLS.join(', ')}`}>
          <div className="marquee-track gap-3 px-1.5">
            {[...SKILLS, ...SKILLS].map((skill, i) => (
              <span
                key={`${skill}-${i}`}
                aria-hidden
                className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-line bg-panel py-2 pl-2 pr-4 text-sm font-medium text-fg"
              >
                <SkillLogo name={skill} size={26} />
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
