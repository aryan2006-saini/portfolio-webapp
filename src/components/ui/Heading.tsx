'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

/** One heading style for every section: mono eyebrow, display title, short lede. */
export default function Heading({
  eyebrow,
  title,
  lede,
  align = 'left',
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: 'left' | 'center';
}) {
  const centered = align === 'center';
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55 }}
      className={`mb-12 max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}
    >
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-hl">
        <span aria-hidden className="mr-2 text-subtle">{'//'}</span>
        {eyebrow}
      </p>
      <h2
        className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-fg sm:text-5xl"
      >
        {title}
      </h2>
      {lede && (
        <p className={`mt-4 text-base leading-relaxed text-muted ${centered ? 'mx-auto' : ''} max-w-2xl`}>
          {lede}
        </p>
      )}
    </motion.div>
  );
}
