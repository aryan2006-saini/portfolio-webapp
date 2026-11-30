export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative z-[2] min-h-screen bg-slate-100 print:bg-white">
      {children}
    </div>
  );
}
