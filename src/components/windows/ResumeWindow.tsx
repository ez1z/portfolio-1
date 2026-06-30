"use client";

export default function ResumeWindow() {
  return (
    <div className="px-6 py-8 text-center text-slate-200">
      <p className="text-sm text-slate-300">{/* TODO: one-line summary */}Full-stack developer — web &amp; mobile.</p>
      {/* TODO: drop resume.pdf in /public and this link works */}
      <a
        href="/resume.pdf"
        download
        className="mt-4 inline-block rounded-lg border border-white/20 bg-white/10 px-5 py-2 text-sm hover:bg-white/15"
      >
        Download résumé (PDF)
      </a>
      <p className="mt-2 text-[11px] text-slate-500">TODO: add public/resume.pdf</p>
    </div>
  );
}
