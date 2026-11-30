'use client';

import { Fragment, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
  Award,
  Briefcase,
  ChevronDown,
  Download,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Wrench,
  X,
} from 'lucide-react';
import { RESUME_PATH, RESUME_PDF_PATH } from '@/lib/constants';
import { RESUME, SKILL_ALIASES } from '@/lib/resume';
import { GithubIcon, LeetCodeIcon, LinkedinIcon } from '@/components/ui/icons';
import Heading from '@/components/ui/Heading';
import SkillLogo from '@/components/ui/SkillLogo';

/** Render the resume's **bold** markers as <strong>. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-fg">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}

type TabId = 'experience' | 'projects' | 'skills' | 'education' | 'achievements';

const TABS: { id: TabId; label: string; icon: typeof Briefcase; count?: number }[] = [
  { id: 'experience', label: 'Experience', icon: Briefcase, count: RESUME.experience.length },
  { id: 'projects', label: 'Projects', icon: FolderGit2, count: RESUME.projects.length },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'achievements', label: 'Achievements', icon: Award, count: RESUME.achievements.length },
];

function matchesSkill(skill: string, stack: readonly string[], bullets: readonly string[]) {
  const names = [skill, ...(SKILL_ALIASES[skill] ?? [])].map((n) => n.toLowerCase());
  if (stack.some((s) => names.includes(s.toLowerCase()))) return true;
  const text = bullets.join(' ').toLowerCase();
  return names.some((n) => n.length > 2 && text.includes(n));
}

function Chip({ children, active = false }: { children: ReactNode; active?: boolean }) {
  return (
    <span
      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] transition-colors ${
        active
          ? 'border-hl/60 bg-hl/15 text-hl'
          : 'border-line bg-fg/[0.04] text-muted'
      }`}
    >
      {children}
    </span>
  );
}

const panel = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.18 } },
};

export default function Resume() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [tab, setTab] = useState<TabId>('experience');
  const [openProject, setOpenProject] = useState(0);
  const [skill, setSkill] = useState<string | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const usage = useMemo(() => {
    if (!skill) return [];
    const hits: { label: string; go: () => void }[] = [];
    RESUME.experience.forEach((job) => {
      if (matchesSkill(skill, job.stack, job.bullets)) {
        hits.push({ label: `${job.org} (experience)`, go: () => setTab('experience') });
      }
    });
    RESUME.projects.forEach((project, index) => {
      if (matchesSkill(skill, project.stack, project.bullets)) {
        hits.push({
          label: project.title,
          go: () => {
            setOpenProject(index);
            setTab('projects');
          },
        });
      }
    });
    return hits;
  }, [skill]);

  // Arrow keys move between tabs, as in a native tab list.
  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + TABS.length) % TABS.length;
    setTab(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section ref={ref} id="resume" className="section-shell">
      <div className="section-container">
        <Heading
          eyebrow="Resume"
          title={
            <>
              The full resume, <span className="text-hl">interactive.</span>
            </>
          }
          lede="Every line of my one-page resume. Switch sections, open a project, or pick a skill to see where I used it."
        />

        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          {/* ── Identity card ── */}
          <motion.aside
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative h-fit overflow-hidden tile p-6 lg:sticky lg:top-24"
          >
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-hl/70 to-transparent"
            />
            <h3 className="text-2xl font-bold tracking-wide text-fg">
              {RESUME.name.toUpperCase()}
            </h3>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted">
              <MapPin size={15} className="mt-0.5 shrink-0 text-hl" />
              {RESUME.location}
            </p>

            <ul className="mt-5 space-y-2 text-sm">
              <li>
                <a
                  href={`tel:${RESUME.contact.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-2 text-muted transition-colors hover:text-hl"
                >
                  <Phone size={15} /> {RESUME.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${RESUME.contact.email}`}
                  className="inline-flex items-center gap-2 text-muted transition-colors hover:text-hl"
                >
                  <Mail size={15} /> {RESUME.contact.email}
                </a>
              </li>
            </ul>

            <div className="mt-4 flex gap-2">
              {[
                { href: RESUME.contact.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
                { href: RESUME.contact.github, label: 'GitHub', Icon: GithubIcon },
                { href: RESUME.contact.leetcode, label: 'LeetCode', Icon: LeetCodeIcon },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-fg/[0.04] text-muted transition-all hover:-translate-y-0.5 hover:border-hl/50 hover:text-hl"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2">
              {RESUME.highlights.map((h) => (
                <div
                  key={h.label}
                  className="rounded-xl border border-line bg-fg/[0.03] px-3 py-2.5"
                >
                  <p className="text-base font-bold text-hl">{h.value}</p>
                  <p className="text-[11px] leading-tight text-subtle">{h.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <a
                href={RESUME_PDF_PATH}
                download="Aryan_Saini_Resume.pdf"
                className="btn-primary justify-center"
              >
                <Download size={16} /> Download PDF
              </a>
              <a href={RESUME_PATH} className="btn-outline justify-center">
                <ExternalLink size={16} /> View the PDF
              </a>
            </div>
          </motion.aside>

          {/* ── Sections ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="min-w-0"
          >
            <div
              role="tablist"
              aria-label="Resume sections"
              className="flex flex-wrap gap-2 tile p-2"
            >
              {TABS.map((t, i) => {
                const active = tab === t.id;
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`resume-tab-${t.id}`}
                    aria-selected={active}
                    aria-controls={`resume-panel-${t.id}`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setTab(t.id)}
                    onKeyDown={(e) => onTabKey(e, i)}
                    className={`relative inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hl/70 ${
                      active ? 'text-fg' : 'text-muted hover:text-fg'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="resume-tab-pill"
                        className="absolute inset-0 rounded-xl border border-hl/30 bg-hl/10"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <Icon size={15} className="relative" />
                    <span className="relative">{t.label}</span>
                    {t.count !== undefined && (
                      <span className="relative rounded-md bg-fg/[0.06] px-1.5 text-[10px] text-muted">
                        {t.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`resume-panel-${tab}`}
              aria-labelledby={`resume-tab-${tab}`}
              className="mt-4"
            >
              <AnimatePresence mode="wait">
                {tab === 'experience' && (
                  <motion.div key="experience" {...panel} className="space-y-4">
                    {RESUME.experience.map((job) => (
                      <article
                        key={job.org}
                        className="tile p-6"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <h4 className="text-lg font-semibold text-fg">
                              {job.org}{' '}
                              <span className="text-subtle">—</span>{' '}
                              <a
                                href={job.link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-hl underline-offset-4 hover:underline"
                              >
                                {job.link.label}
                              </a>
                            </h4>
                            <p className="mt-1 text-sm italic text-muted">
                              {job.role} <span className="text-subtle">|</span> {job.context}
                            </p>
                          </div>
                          <div className="text-right text-sm">
                            <p className="font-mono text-hl">{job.dates}</p>
                            <p className="italic text-subtle">{job.location}</p>
                          </div>
                        </div>
                        <ul className="mt-5 space-y-3">
                          {job.bullets.map((b) => (
                            <li key={b} className="flex gap-3 text-sm leading-relaxed text-muted">
                              <span
                                aria-hidden
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hl"
                              />
                              <span>
                                <Rich text={b} />
                              </span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                          {job.stack.map((s) => (
                            <Chip key={s} active={skill !== null && matchesSkill(skill, [s], [])}>
                              {s}
                            </Chip>
                          ))}
                        </div>
                      </article>
                    ))}
                  </motion.div>
                )}

                {tab === 'projects' && (
                  <motion.div key="projects" {...panel} className="space-y-3">
                    {RESUME.projects.map((project, index) => {
                      const open = openProject === index;
                      const hit = skill !== null && matchesSkill(skill, project.stack, project.bullets);
                      return (
                        <article
                          key={project.title}
                          className={`overflow-hidden rounded-2xl border bg-panel transition-colors ${
                            hit ? 'border-hl/40' : 'border-line'
                          }`}
                        >
                          <div className="flex flex-wrap items-center gap-3 p-5">
                            <button
                              type="button"
                              onClick={() => setOpenProject(open ? -1 : index)}
                              aria-expanded={open}
                              aria-controls={`resume-project-${index}`}
                              className="flex min-h-11 min-w-0 flex-1 items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hl/70 rounded-lg"
                            >
                              <motion.span animate={{ rotate: open ? 180 : 0 }} className="shrink-0">
                                <ChevronDown size={18} className="text-hl" />
                              </motion.span>
                              <span className="font-semibold text-fg">{project.title}</span>
                            </button>
                            <div className="flex items-center gap-2">
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-line bg-fg/[0.04] px-3 text-xs text-muted transition-colors hover:border-hl/50 hover:text-hl"
                              >
                                <GithubIcon className="h-3.5 w-3.5" /> GitHub
                              </a>
                              {project.live && (
                                <a
                                  href={project.live}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-3 text-xs font-medium text-emerald-700 dark:text-emerald-300 transition-colors hover:border-emerald-300/60"
                                >
                                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Live
                                </a>
                              )}
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2 px-5 pb-4">
                            {project.stack.map((s) => (
                              <Chip key={s} active={skill !== null && matchesSkill(skill, [s], [])}>
                                {s}
                              </Chip>
                            ))}
                          </div>
                          <AnimatePresence initial={false}>
                            {open && (
                              <motion.ul
                                id={`resume-project-${index}`}
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                className="space-y-3 border-t border-line px-5 py-4"
                              >
                                {project.bullets.map((b) => (
                                  <li
                                    key={b}
                                    className="flex gap-3 text-sm leading-relaxed text-muted"
                                  >
                                    <span
                                      aria-hidden
                                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hl"
                                    />
                                    <span>
                                      <Rich text={b} />
                                    </span>
                                  </li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </article>
                      );
                    })}
                  </motion.div>
                )}

                {tab === 'skills' && (
                  <motion.div
                    key="skills"
                    {...panel}
                    className="tile p-6"
                  >
                    <p className="mb-5 text-xs text-subtle">
                      Pick a skill to see where it shows up in my experience and projects.
                    </p>
                    <div className="space-y-5">
                      {RESUME.skills.map((group) => (
                        <div key={group.group}>
                          <h4 className="mb-2 text-sm font-semibold text-fg">{group.group}</h4>
                          <div className="flex flex-wrap gap-2">
                            {group.items.map((item) => {
                              const active = skill === item;
                              return (
                                <button
                                  key={item}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => setSkill(active ? null : item)}
                                  className={`inline-flex min-h-9 items-center gap-2 rounded-full border py-1 pl-1.5 pr-3 text-xs transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hl/70 ${
                                    active
                                      ? 'border-hl/60 bg-hl/15 text-hl'
                                      : 'border-line bg-fg/[0.04] text-muted hover:border-fg/[0.2]'
                                  }`}
                                >
                                  <SkillLogo name={item} size={18} />
                                  {item}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>

                    <AnimatePresence>
                      {skill && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-6 overflow-hidden rounded-xl border border-hl/20 bg-hl/[0.06] p-4"
                          aria-live="polite"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-sm text-muted">
                              <span className="font-semibold text-hl">{skill}</span>{' '}
                              {usage.length
                                ? `appears in ${usage.length} ${usage.length === 1 ? 'entry' : 'entries'}:`
                                : 'is on my skill list; it is not named in a resume entry.'}
                            </p>
                            <button
                              type="button"
                              onClick={() => setSkill(null)}
                              aria-label="Clear skill"
                              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-muted hover:text-fg"
                            >
                              <X size={16} />
                            </button>
                          </div>
                          {usage.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {usage.map((u) => (
                                <button
                                  key={u.label}
                                  type="button"
                                  onClick={u.go}
                                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-fg/[0.1] bg-fg/[0.05] px-3 text-xs text-fg transition-colors hover:border-hl/50 hover:text-hl"
                                >
                                  {u.label} →
                                </button>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}

                {tab === 'education' && (
                  <motion.div
                    key="education"
                    {...panel}
                    className="tile p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h4 className="text-lg font-semibold text-fg">{RESUME.education.school}</h4>
                        <p className="mt-1 text-sm text-muted">{RESUME.education.degree}</p>
                      </div>
                      <div className="text-right text-sm">
                        <p className="font-mono text-hl">{RESUME.education.dates}</p>
                        <p className="text-muted">CGPA: {RESUME.education.cgpa}</p>
                      </div>
                    </div>
                    <p className="mt-5 text-sm font-semibold text-fg">Relevant Coursework</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {RESUME.education.coursework.map((c) => (
                        <Chip key={c}>{c}</Chip>
                      ))}
                    </div>
                  </motion.div>
                )}

                {tab === 'achievements' && (
                  <motion.div key="achievements" {...panel} className="space-y-3">
                    {RESUME.achievements.map((a, i) => (
                      <motion.div
                        key={a}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0, transition: { delay: i * 0.07 } }}
                        className="flex gap-4 tile p-5"
                      >
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-hl/15 bg-hl/10 text-hl">
                          <Award size={18} />
                        </span>
                        <p className="text-sm leading-relaxed text-muted">
                          <Rich text={a} />
                        </p>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
