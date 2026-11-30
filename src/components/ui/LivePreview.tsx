'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Lock, MousePointerClick, X } from 'lucide-react';

const FRAME_W = 1440;
const FRAME_H = 900;

/**
 * A browser window showing a site. `live` embeds the real page (for sites that allow
 * framing); otherwise the `poster` screenshot is shown. Either way the address bar
 * links to the real site.
 */
export default function LivePreview({
  url,
  poster,
  live = false,
  title,
}: {
  url: string;
  poster: string;
  live?: boolean;
  title: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const [loaded, setLoaded] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const host = url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / FRAME_W);
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="overflow-hidden rounded-2xl border border-fg/[0.1] bg-[#0b0c1d] shadow-[0_30px_80px_-20px_rgba(6,182,212,0.25)]">
      {/* window chrome */}
      <div className="flex items-center gap-3 border-b border-line bg-fg/[0.03] px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-w-0 flex-1 items-center gap-2 rounded-lg bg-black/30 px-3 py-1.5 text-xs text-muted transition-colors hover:text-hl"
        >
          <Lock size={12} className="shrink-0 text-emerald-400" />
          <span className="truncate font-mono">{host}</span>
          <ExternalLink size={12} className="ml-auto shrink-0" />
        </a>
        <span
          className={`hidden rounded-md px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider sm:inline ${
            live ? 'bg-emerald-400/15 text-emerald-700 dark:text-emerald-300' : 'bg-fg/[0.06] text-muted'
          }`}
        >
          {live ? 'Live' : 'Preview'}
        </span>
      </div>

      {/* page */}
      <div ref={boxRef} className="relative aspect-[16/10] overflow-hidden bg-[#0b0c1d]">
        <Image
          src={poster}
          alt={`${title} home page`}
          fill
          sizes="(min-width: 1024px) 640px, 100vw"
          className={`object-cover object-top transition-opacity duration-500 ${
            live && loaded ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {live && (
          <iframe
            src={url}
            title={`${title} (live)`}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            sandbox="allow-scripts allow-same-origin allow-forms allow-modals"
            className="absolute left-0 top-0 origin-top-left border-0"
            style={{
              width: FRAME_W,
              height: FRAME_H,
              transform: `scale(${scale})`,
              pointerEvents: interactive ? 'auto' : 'none',
            }}
          />
        )}

        {live && !interactive && (
          <button
            type="button"
            onClick={() => setInteractive(true)}
            className="group absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/60 via-transparent to-transparent pb-6 opacity-100 transition-opacity focus-visible:outline-none sm:opacity-0 sm:hover:opacity-100 sm:focus-visible:opacity-100"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg">
              <MousePointerClick size={16} /> Try the live app here
            </span>
          </button>
        )}

        {live && interactive && (
          <button
            type="button"
            onClick={() => setInteractive(false)}
            aria-label="Stop interacting with the live app"
            className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-black/70 text-fg"
          >
            <X size={16} />
          </button>
        )}

        {!live && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${host}`}
            className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/60 via-transparent to-transparent pb-6 opacity-100 transition-opacity sm:opacity-0 sm:hover:opacity-100 sm:focus-visible:opacity-100"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg">
              <ExternalLink size={16} /> Visit {host}
            </span>
          </a>
        )}
      </div>
    </div>
  );
}
