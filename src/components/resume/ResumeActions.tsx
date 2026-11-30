import Link from 'next/link';
import { RESUME_PDF_PATH } from '@/lib/constants';

export default function ResumeActions() {
  return (
    <div className="flex flex-wrap gap-2">
      <a
        href={RESUME_PDF_PATH}
        download="Aryan_Saini_Resume.pdf"
        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white"
      >
        Download PDF
      </a>
      <a
        href={RESUME_PDF_PATH}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
      >
        Open in new tab
      </a>
      <Link
        href="/"
        className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
      >
        Back to portfolio
      </Link>
    </div>
  );
}
