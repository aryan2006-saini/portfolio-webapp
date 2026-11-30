'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Download, Mail, Phone } from 'lucide-react';
import { GithubIcon, LeetCodeIcon, LinkedinIcon } from '@/components/ui/icons';
import { PERSONAL, RESUME_PDF_PATH, SOCIAL_LINKS } from '@/lib/constants';

const LINKS = [
  {
    href: `tel:${PERSONAL.phone.replace(/\s/g, '')}`,
    label: 'Phone',
    value: PERSONAL.phone,
    Icon: Phone,
    external: false,
    download: false,
  },
  {
    href: SOCIAL_LINKS.linkedin.url,
    label: 'LinkedIn',
    value: SOCIAL_LINKS.linkedin.handle,
    Icon: LinkedinIcon,
    external: true,
    download: false,
  },
  {
    href: SOCIAL_LINKS.github.url,
    label: 'GitHub',
    value: SOCIAL_LINKS.github.handle,
    Icon: GithubIcon,
    external: true,
    download: false,
  },
  {
    href: SOCIAL_LINKS.leetcode.url,
    label: 'LeetCode',
    value: SOCIAL_LINKS.leetcode.handle,
    Icon: LeetCodeIcon,
    external: true,
    download: false,
  },
  {
    href: RESUME_PDF_PATH,
    label: 'Resume',
    value: 'Download PDF',
    Icon: Download,
    external: false,
    download: true,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = SOCIAL_LINKS.email.url;
    }
  };

  return (
    <section id="contact" className="section-shell">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="tile grid gap-10 p-7 sm:p-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
        >
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
              {PERSONAL.status}
            </p>
            <h2 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-fg sm:text-6xl">
              Hiring for a role or an internship? <span className="text-hl">Let&apos;s talk.</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
              I&apos;m looking for full-stack, backend and AI engineering roles. Email is the fastest
              way to reach me.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={SOCIAL_LINKS.email.url} className="btn-primary">
                <Mail size={16} /> {PERSONAL.email}
              </a>
              <button type="button" onClick={copyEmail} className="btn-outline" aria-live="polite">
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied' : 'Copy email'}
              </button>
            </div>
          </div>

          <ul className="flex flex-col justify-end divide-y divide-line border-y border-line">
            {LINKS.map(({ href, label, value, Icon, external, download }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  {...(download ? { download: 'Aryan_Saini_Resume.pdf' } : {})}
                  className="group flex min-h-14 items-center justify-between gap-4 py-3 text-fg transition-colors hover:text-hl"
                >
                  <span className="inline-flex items-center gap-3">
                    <Icon className="h-4 w-4" size={16} />
                    <span className="text-sm text-subtle">{label}</span>
                  </span>
                  <span className="inline-flex items-center gap-2 text-sm">
                    {value}
                    <ArrowUpRight size={14} className="text-subtle group-hover:text-hl" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
