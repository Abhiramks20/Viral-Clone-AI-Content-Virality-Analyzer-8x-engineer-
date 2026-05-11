import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="container flex flex-col items-start justify-between gap-3 text-sm text-slate-400 sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} ViralIQ.</p>
        <div className="flex gap-4">
          <Link href="/upload" className="transition hover:text-slate-200">
            Upload
          </Link>
          <Link href="/docs/ai-log" className="transition hover:text-slate-200">
            AI Logs
          </Link>
        </div>
      </div>
    </footer>
  );
}
