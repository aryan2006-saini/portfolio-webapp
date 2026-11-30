import { PERSONAL, STARTUP } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="section-container flex flex-col gap-3 py-8 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {PERSONAL.name} · Lucknow, India
        </p>
        <p>
          Co-founder of{' '}
          <a
            href={STARTUP.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg underline decoration-hl underline-offset-4"
          >
            {STARTUP.domain}
          </a>{' '}
          · Press{' '}
          <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-xs">Ctrl</kbd>{' '}
          <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-xs">K</kbd> to jump
          around
        </p>
      </div>
    </footer>
  );
}
