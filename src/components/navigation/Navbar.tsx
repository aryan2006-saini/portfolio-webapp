'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL, RESUME_PDF_PATH } from '@/lib/constants';
import { useActiveSection, useScrollProgress } from '@/hooks';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function Navbar() {
  const progress = useScrollProgress();
  // "hero" is observed too, so no nav link is highlighted while the hero is on screen.
  const ids = useMemo(() => ['hero', ...NAV_ITEMS.map((item) => item.href.slice(1))], []);
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <div
        aria-hidden
        className="fixed left-0 top-0 z-[10001] h-[2px] bg-accent"
        style={{ width: `${progress}%` }}
      />
      <header className="fixed inset-x-0 top-0 z-[10000] border-b border-line bg-bg/80 backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-16 max-w-[76rem] items-center justify-between gap-4 px-5 sm:px-8"
        >
          <a href="#hero" className="flex items-center gap-2.5" aria-label="Aryan Saini, back to top">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-accent font-display text-sm font-bold text-ink">
              {PERSONAL.initials}
            </span>
            <span className="hidden whitespace-nowrap font-display text-base font-semibold text-fg sm:block">
              Aryan Saini
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm transition-colors ${
                      isActive ? 'bg-fg/[0.07] text-fg' : 'text-muted hover:text-fg'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 whitespace-nowrap rounded-full border border-line px-3 py-1.5 text-xs text-muted xl:inline-flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
              {PERSONAL.status}
            </span>
            <ThemeToggle />
            <a
              href={RESUME_PDF_PATH}
              download="Aryan_Saini_Resume.pdf"
              className="hidden whitespace-nowrap rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 sm:inline-flex"
            >
              Resume
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-fg lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="fixed inset-x-0 top-16 z-[9999] border-b border-line bg-bg px-5 pb-6 pt-2 lg:hidden"
          >
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-line py-4 font-display text-2xl text-fg"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 inline-flex items-center gap-2 text-sm text-muted">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
              {PERSONAL.status}
            </p>
            <a
              href={RESUME_PDF_PATH}
              download="Aryan_Saini_Resume.pdf"
              className="btn-primary mt-4 w-full justify-center"
            >
              Download resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
