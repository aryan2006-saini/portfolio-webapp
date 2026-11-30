'use client';

import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowRight,
  ExternalLink,
  Hash,
  User,
  Code,
  Mail,
} from 'lucide-react';
import { COMMAND_ITEMS } from '@/lib/constants';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Navigation: <Hash size={14} />,
  Profiles: <User size={14} />,
  Projects: <Code size={14} />,
  Contact: <Mail size={14} />,
};

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Keyboard shortcut to open. Opening starts from an empty search.
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            setQuery('');
            setSelectedIndex(0);
          }
          return !prev;
        });
      }
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  // Focus the input once the palette has rendered.
  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 50);
    return () => window.clearTimeout(timer);
  }, [open]);

  // Filter items
  const filtered = useMemo(() => {
    if (!query.trim()) return COMMAND_ITEMS;
    const q = query.toLowerCase();
    return COMMAND_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query]);

  // Group by category
  const grouped = useMemo(() => {
    const groups: Record<string, typeof COMMAND_ITEMS> = {};
    filtered.forEach((item) => {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    });
    return groups;
  }, [filtered]);

  // Flat list for keyboard navigation
  const flatList = useMemo(() => {
    const result: typeof COMMAND_ITEMS = [];
    Object.values(grouped).forEach((items) => {
      result.push(...items);
    });
    return result;
  }, [grouped]);

  // Activate item
  const activateItem = useCallback(
    (item: (typeof COMMAND_ITEMS)[number]) => {
      setOpen(false);
      if ('external' in item && item.external) {
        window.open(item.href, '_blank', 'noopener,noreferrer');
      } else {
        const el = document.querySelector(item.href);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    },
    []
  );

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev < flatList.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev > 0 ? prev - 1 : flatList.length - 1
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (flatList[selectedIndex]) {
        activateItem(flatList[selectedIndex]);
      }
    }
  };

  // Scroll selected into view
  useEffect(() => {
    if (!listRef.current) return;
    const activeEl = listRef.current.querySelector('[data-active="true"]');
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);


  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="cmd-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="cmd-box"
            onKeyDown={handleKeyDown}
          >
            {/* Search Input */}
            <div className="relative">
              <Search
                size={18}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--text-3)]"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Search or jump to..."
                className="cmd-input pl-12"
              />
              <kbd className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[var(--text-3)] border border-[var(--border)] rounded px-1.5 py-0.5 font-mono">
                ESC
              </kbd>
            </div>

            {/* Command List */}
            <div
              ref={listRef}
              className="max-h-[60vh] overflow-y-auto py-2"
            >
              {Object.keys(grouped).length === 0 ? (
                <div className="py-8 text-center text-[var(--text-3)] text-sm">
                  No results found
                </div>
              ) : (
                Object.entries(grouped).map(([category, items]) => {
                  return (
                    <div key={category}>
                      {/* Category Label */}
                      <div className="px-4 pt-3 pb-1 text-[10px] font-mono uppercase tracking-[2px] text-[var(--text-3)] flex items-center gap-2">
                        {CATEGORY_ICONS[category]}
                        {category}
                      </div>

                      {/* Items */}
                      {items.map((item) => {
                        const flatIndex = flatList.indexOf(item);
                        const isSelected = flatIndex === selectedIndex;
                        const isExternal = 'external' in item && item.external;
                        return (
                          <button
                            key={`${item.label}-${item.href}`}
                            data-active={isSelected}
                            onClick={() => activateItem(item)}
                            onMouseEnter={() => setSelectedIndex(flatIndex)}
                            className={`cmd-item w-full text-left ${
                              isSelected ? 'active' : ''
                            }`}
                          >
                            <span className="flex-1">{item.label}</span>
                            {isExternal ? (
                              <ExternalLink
                                size={12}
                                className="text-[var(--text-3)]"
                              />
                            ) : (
                              <ArrowRight
                                size={12}
                                className={`text-[var(--text-3)] transition-transform ${
                                  isSelected ? 'translate-x-1' : ''
                                }`}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-[var(--border)] px-4 py-2 flex items-center justify-between text-[10px] text-[var(--text-3)] font-mono">
              <span className="flex items-center gap-2">
                <kbd className="border border-[var(--border)] rounded px-1 py-0.5">
                  ↑↓
                </kbd>
                Navigate
                <kbd className="border border-[var(--border)] rounded px-1 py-0.5 ml-2">
                  ↵
                </kbd>
                Select
              </span>
              <span className="flex items-center gap-1">
                <kbd className="border border-[var(--border)] rounded px-1 py-0.5">
                  Ctrl
                </kbd>
                +
                <kbd className="border border-[var(--border)] rounded px-1 py-0.5">
                  K
                </kbd>
                Toggle
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
