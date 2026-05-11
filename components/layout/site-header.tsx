import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight">
          <span className="bg-gradient-to-r from-amber-300 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
            ViralIQ
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm text-slate-300 md:flex">
          <Link href="#preview" className="transition hover:text-white">
            Preview
          </Link>
          <Link href="/upload" className="transition hover:text-white">
            Upload
          </Link>
          <Badge variant="muted">Contest Build</Badge>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link href="/upload">Try Demo</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
