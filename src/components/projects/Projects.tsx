'use client';

import Image from 'next/image';
import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Heading from '@/components/ui/Heading';
import LivePreview from '@/components/ui/LivePreview';
import { GithubIcon } from '@/components/ui/icons';
import { SOCIAL_LINKS } from '@/lib/constants';
import { RESUME } from '@/lib/resume';

const [documind, ...others] = RESUME.projects;

/** DocuMind's request path, drawn as steps. */
const PIPELINE = [
  { step: 'Upload', detail: 'PDF → page-aware chunks' },
  { step: 'Embed', detail: 'BGE (ONNX) → pgvector' },
  { step: 'Retrieve', detail: 'vector + full-text, RRF' },
  { step: 'Rerank', detail: 'cross-encoder' },
  { step: 'Answer', detail: 'GPT-OSS, cited [n]' },
];

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? (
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

function repoSlug(url: string) {
  return url.replace('https://github.com/', '');
}

export default function Projects() {
  return (
    <section id="work" className="section-shell">
      <div className="section-container">
        <Heading
          eyebrow="Selected work"
          title={
            <>
              Things I&apos;ve built, <span className="text-hl">running for real.</span>
            </>
          }
          lede="The featured project is live below: open it and ask it a question about a PDF."
        />

        {/* Featured: DocuMind */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="tile grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]"
        >
          <div className="flex flex-col">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-hl">
              Featured · RAG
            </p>
            <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
              {documind.title}
            </h3>
            <ul className="mt-5 space-y-3">
              {documind.bullets.map((b) => (
                <li key={b} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hl" />
                  <span>
                    <Rich text={b} />
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {documind.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              {documind.live && (
                <a href={documind.live} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Open the live app <ArrowUpRight size={16} />
                </a>
              )}
              <a href={documind.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <GithubIcon className="h-4 w-4" /> Source
              </a>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-4">
            {documind.live && (
              <LivePreview url={documind.live} poster="/previews/documind.png" title="DocuMind" live />
            )}
            <ol className="grid grid-cols-2 gap-2 sm:grid-cols-5" aria-label="How DocuMind answers a question">
              {PIPELINE.map((p, i) => (
                <motion.li
                  key={p.step}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className="rounded-xl border border-line p-3"
                >
                  <p className="font-mono text-[10px] text-hl">0{i + 1}</p>
                  <p className="mt-1 text-sm font-semibold text-fg">{p.step}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-subtle">{p.detail}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </motion.article>

        {/* The rest */}
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {others.map((project, i) => (
            <motion.a
              key={project.title}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: 0.08 * i }}
              className="tile tile-hover group flex flex-col"
            >
              <div className="relative aspect-[2/1] border-b border-line bg-bg">
                <Image
                  src={`https://opengraph.githubassets.com/1/${repoSlug(project.github)}`}
                  alt={`GitHub preview of ${project.title}`}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-fg">{project.title}</h3>
                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-subtle transition-colors group-hover:text-hl"
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  <Rich text={project.bullets[0]} />
                </p>
                <p className="mt-auto pt-5 font-mono text-[11px] text-subtle">
                  {project.stack.slice(0, 4).join(' · ')}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        <a
          href={SOCIAL_LINKS.github.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-hl"
        >
          More on GitHub <ArrowUpRight size={14} />
        </a>
      </div>
    </section>
  );
}
