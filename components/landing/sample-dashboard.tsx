import { ArrowUpRight, ChartSpline, Sparkles } from "lucide-react";

import { sampleResults } from "@/lib/analysis/demo-data";

import { Panel } from "@/components/ui/panel";

export function SampleDashboardSection() {
  return (
    <section id="preview" className="container pb-20">
      <Panel className="relative overflow-hidden border-violet-300/20 bg-slate-950/55 p-8">
        <div className="absolute -left-32 -top-24 size-80 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute -bottom-32 right-10 size-80 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="relative z-10 grid gap-7 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-violet-300">Sample analysis</p>
                <h3 className="mt-2 text-3xl font-semibold">The money screen judges screenshot</h3>
              </div>
              <div className="rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs text-slate-200">
                <Sparkles className="mr-2 inline size-3.5 text-violet-200" />
                Live benchmark mode
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-5">
              <Panel className="sm:col-span-2 border-violet-300/25 bg-slate-950/60">
                <p className="text-xs text-slate-400">Overall score</p>
                <p className="mt-2 text-5xl font-semibold text-gradient">{sampleResults.score}</p>
                <p className="mt-1 text-xs text-emerald-300">+14 vs creator baseline</p>
              </Panel>

              <div className="sm:col-span-3 grid gap-3 sm:grid-cols-2">
                {sampleResults.metrics.map((metric) => (
                  <Panel key={metric.label} className="border-white/10 bg-white/[0.03] p-4">
                    <p className="text-xs text-slate-400">{metric.label}</p>
                    <p className="mt-2 text-xl font-semibold">{metric.value}</p>
                    <div className="mt-2 h-1.5 rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-300"
                        style={{ width: `${metric.value}%` }}
                      />
                    </div>
                  </Panel>
                ))}
              </div>
            </div>
          </div>

          <Panel className="border-white/10 bg-white/[0.02]">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-200">AI strategist notes</p>
              <ChartSpline className="size-4 text-violet-300" />
            </div>
            <div className="mt-4 space-y-3">
              {sampleResults.highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-white/10 bg-slate-950/65 p-3 text-sm text-slate-200"
                >
                  {item}
                </div>
              ))}
            </div>

            <button className="mt-5 inline-flex items-center gap-2 rounded-lg border border-violet-300/35 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-100 transition hover:bg-violet-500/20">
              See full dashboard
              <ArrowUpRight className="size-4" />
            </button>
          </Panel>
        </div>
      </Panel>
    </section>
  );
}
