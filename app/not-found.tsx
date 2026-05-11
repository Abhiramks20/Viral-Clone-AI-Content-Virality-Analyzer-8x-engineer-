import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";

export default function NotFound() {
  return (
    <main className="container flex min-h-screen items-center justify-center py-20">
      <Panel className="w-full max-w-lg border-white/10 bg-slate-950/55 text-center">
        <p className="text-xs uppercase tracking-[0.22em] text-violet-300">404</p>
        <h1 className="mt-3 text-3xl font-semibold">Page not found</h1>
        <p className="mt-3 text-sm text-slate-300">
          This route is outside the ViralIQ demo flow. Jump back to the landing page.
        </p>

        <Button asChild className="mt-6">
          <Link href="/">Back to ViralIQ</Link>
        </Button>
      </Panel>
    </main>
  );
}
