import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";

const entries = [
  {
    stage: "Architecture",
    model: "Codex",
    log: "Scoped the product to an AI critique experience with Next.js App Router, local draft/result persistence, and an API route for deterministic mock analysis.",
  },
  {
    stage: "Prompt Strategy",
    model: "Codex",
    log: "Created a strict JSON-oriented critique prompt schema emphasizing hook psychology, retention, pacing, CTA strength, and rewrite generation.",
  },
  {
    stage: "UI Execution",
    model: "Codex",
    log: "Implemented cinematic dark-luxury visuals across landing, upload, thinking sequence, and results dashboard using Tailwind + Framer Motion + Recharts.",
  },
  {
    stage: "Debug / Refine",
    model: "Codex",
    log: "Added client-side stores for resilient flow, object URL cleanup, and fallback routes for missing drafts/results to improve demo reliability.",
  },
];

export default function AILogPage() {
  return (
    <main className="min-h-screen">
      <SiteHeader />

      <section className="container py-14">
        <div className="mb-6 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.24em] text-violet-300">Submission Artifact</p>
          <h1 className="mt-2 text-3xl font-semibold">AI-Assisted Development Log</h1>
          <p className="mt-2 text-sm text-slate-300">
            This page documents model-assisted architecture, prompting, UI iteration, and refinement steps used while building ViralIQ.
          </p>
        </div>

        <div className="space-y-4">
          {entries.map((entry) => (
            <Panel key={entry.stage} className="border-white/10 bg-slate-950/45">
              <div className="mb-3 flex items-center gap-2">
                <Badge>{entry.stage}</Badge>
                <Badge variant="muted">Model: {entry.model}</Badge>
              </div>
              <p className="text-sm text-slate-200">{entry.log}</p>
            </Panel>
          ))}
        </div>
      </section>
    </main>
  );
}
