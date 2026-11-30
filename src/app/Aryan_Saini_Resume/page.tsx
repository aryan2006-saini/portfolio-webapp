import ResumeActions from '@/components/resume/ResumeActions';
import { PERSONAL, RESUME_PDF_PATH } from '@/lib/constants';

export const metadata = {
  title: 'Aryan Saini — Resume',
  description: `Resume of ${PERSONAL.name}, ${PERSONAL.title}.`,
};

/** Shows the real resume PDF, so the site and the file never drift apart. */
export default function ResumePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-4 px-4 py-6 text-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{PERSONAL.name} — Resume</h1>
          <p className="text-sm text-slate-600">{PERSONAL.title}</p>
        </div>
        <ResumeActions />
      </div>

      <object
        data={`${RESUME_PDF_PATH}#view=FitH`}
        type="application/pdf"
        aria-label={`${PERSONAL.name} resume`}
        className="h-[85vh] min-h-[600px] w-full rounded-xl border border-slate-300 bg-white shadow-sm"
      >
        <div className="p-8 text-center text-sm text-slate-700">
          <p>This browser cannot show the PDF here.</p>
          <a href={RESUME_PDF_PATH} className="mt-3 inline-block font-semibold underline">
            Open the resume PDF
          </a>
        </div>
      </object>
    </main>
  );
}
