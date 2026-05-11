"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Sparkles, WandSparkles } from "lucide-react";

import type { AnalysisResult } from "@/types/analysis";

import { RetentionLine } from "@/components/charts/retention-line";
import { ScoreBars } from "@/components/charts/score-bars";
import { ViralityRadar } from "@/components/charts/virality-radar";
import { ScoreRing } from "@/components/dashboard/score-ring";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";

interface ResultsViewProps {
  result: AnalysisResult;
  recentIds: string[];
}

function useCopyFeedback() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied(null), 1400);
    } catch {
      setCopied(null);
    }
  };

  return { copied, copy };
}

function CopyButton({ onClick, active }: { onClick: () => void; active: boolean }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1 rounded-md border border-white/20 px-2.5 py-1 text-xs text-slate-200 transition hover:border-violet-300/60 hover:bg-violet-500/10"
    >
      {active ? <Check className="size-3.5 text-emerald-300" /> : <Copy className="size-3.5" />}
      {active ? "Copied" : "Copy"}
    </button>
  );
}

export function ResultsView({ result, recentIds }: ResultsViewProps) {
  const { copied, copy } = useCopyFeedback();

  const primaryMetrics = useMemo(
    () => [
      { label: "Hook", value: result.hookScore },
      { label: "Retention", value: result.retentionScore },
      { label: "Emotion", value: result.emotionalImpact },
      { label: "CTA", value: result.ctaStrength },
      { label: "Pacing", value: result.pacingScore },
      { label: "Thumbnail", value: result.thumbnailScore },
    ],
    [result],
  );

  return (
    <div className="space-y-6">
      <Panel className="border-violet-300/25 bg-slate-950/55">
        <div className="grid gap-6 lg:grid-cols-[auto_1fr]">
          <div className="flex justify-center lg:justify-start">
            <ScoreRing score={result.overallScore} />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="gold">
                <Sparkles className="mr-1.5 size-3.5" /> AI Critique Complete
              </Badge>
              <Badge variant="muted" className="capitalize">
                {result.contentType}
              </Badge>
              {result.sourceFileName ? <Badge variant="muted">{result.sourceFileName}</Badge> : null}
            </div>

            <h1 className="mt-3 text-3xl font-semibold">Your content has breakout potential</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">{result.competitorComparison}</p>

            <div className="mt-5 grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {primaryMetrics.map((metric) => (
                <div key={metric.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <p className="text-xs text-slate-400">{metric.label}</p>
                  <p className="mt-1 text-lg font-semibold">{metric.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Panel>

      <div className="grid gap-6 xl:grid-cols-3">
        <Panel className="border-white/10 bg-slate-950/45 xl:col-span-2">
          <h2 className="text-lg font-semibold">Virality Radar</h2>
          <p className="mt-1 text-sm text-slate-400">Score distribution across creator psychology metrics.</p>
          <ViralityRadar data={result.radar} />
        </Panel>

        <Panel className="border-white/10 bg-slate-950/45">
          <h2 className="text-lg font-semibold">Timeline Analysis</h2>
          <div className="mt-4 space-y-3">
            {result.timeline.map((point) => (
              <div key={point.time} className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2">
                <div className="mb-1 flex items-center justify-between text-xs text-slate-400">
                  <span>{point.time}</span>
                  <span className="uppercase tracking-wide">{point.impact}</span>
                </div>
                <p className="text-sm text-slate-200">{point.note}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel className="border-white/10 bg-slate-950/45">
          <h2 className="text-lg font-semibold">Retention Curve</h2>
          <p className="mt-1 text-sm text-slate-400">Viewer continuation likelihood through key beats.</p>
          <RetentionLine data={result.retentionCurve} />
        </Panel>

        <Panel className="border-white/10 bg-slate-950/45">
          <h2 className="text-lg font-semibold">Score Breakdown</h2>
          <p className="mt-1 text-sm text-slate-400">Fast scan of metric strengths and bottlenecks.</p>
          <ScoreBars data={result.radar} />
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel className="border-violet-300/20 bg-slate-950/55">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Caption Optimization</h2>
            <CopyButton
              onClick={() => copy("optimized-caption", result.optimizedCaption)}
              active={copied === "optimized-caption"}
            />
          </div>

          <div className="mt-4 space-y-4">
            <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
              <p className="text-xs uppercase tracking-wide text-slate-400">Original</p>
              <p className="mt-2 text-sm text-slate-200">{result.originalCaption || "No caption provided."}</p>
            </div>

            <div className="rounded-lg border border-violet-300/30 bg-violet-500/10 p-3">
              <p className="text-xs uppercase tracking-wide text-violet-200">Optimized</p>
              <p className="mt-2 text-sm text-violet-50">{result.optimizedCaption}</p>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs uppercase tracking-wide text-slate-400">Hashtags</p>
                <CopyButton
                  onClick={() => copy("hashtags", result.hashtags.join(" "))}
                  active={copied === "hashtags"}
                />
              </div>
              <p className="text-sm text-slate-100">{result.hashtags.join(" ")}</p>
            </div>
          </div>
        </Panel>

        <Panel className="border-white/10 bg-slate-950/45">
          <h2 className="text-lg font-semibold">AI Rewrite Generator</h2>
          <p className="mt-1 text-sm text-slate-400">Hook and CTA variants for A/B tests.</p>

          <div className="mt-4 space-y-4">
            <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs uppercase tracking-wide text-slate-400">Hook rewrites</p>
                <CopyButton
                  onClick={() => copy("hooks", result.hookRewrites.join("\n"))}
                  active={copied === "hooks"}
                />
              </div>
              <ul className="space-y-2 text-sm text-slate-100">
                {result.hookRewrites.map((hook) => (
                  <li key={hook} className="rounded-md border border-white/10 bg-slate-900/50 px-3 py-2">
                    {hook}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs uppercase tracking-wide text-slate-400">CTA rewrites</p>
                <CopyButton
                  onClick={() => copy("ctas", result.ctaRewrites.join("\n"))}
                  active={copied === "ctas"}
                />
              </div>
              <ul className="space-y-2 text-sm text-slate-100">
                {result.ctaRewrites.map((cta) => (
                  <li key={cta} className="rounded-md border border-white/10 bg-slate-900/50 px-3 py-2">
                    {cta}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr_0.8fr]">
        <Panel className="border-emerald-300/20 bg-emerald-500/[0.06]">
          <h3 className="text-base font-semibold">Strengths</h3>
          <ul className="mt-3 space-y-2 text-sm text-emerald-100">
            {result.strengths.map((item) => (
              <li key={item} className="rounded-md border border-emerald-200/20 bg-emerald-500/10 px-3 py-2">
                {item}
              </li>
            ))}
          </ul>
        </Panel>

        <Panel className="border-rose-300/20 bg-rose-500/[0.06]">
          <h3 className="text-base font-semibold">Weaknesses</h3>
          <ul className="mt-3 space-y-2 text-sm text-rose-100">
            {result.weaknesses.map((item) => (
              <li key={item} className="rounded-md border border-rose-200/20 bg-rose-500/10 px-3 py-2">
                {item}
              </li>
            ))}
          </ul>
        </Panel>

        <Panel className="border-violet-300/20 bg-violet-500/[0.08]">
          <h3 className="flex items-center gap-2 text-base font-semibold">
            <WandSparkles className="size-4 text-violet-200" /> Next moves
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-violet-50">
            {result.suggestions.slice(0, 4).map((item) => (
              <li key={item} className="rounded-md border border-violet-200/20 bg-violet-500/10 px-3 py-2">
                {item}
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      {recentIds.length > 0 ? (
        <Panel className="border-white/10 bg-slate-950/45">
          <h3 className="text-sm font-medium">Recent Analysis IDs</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {recentIds.map((historyId, index) => (
              <motion.span
                key={historyId}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-xs text-slate-300"
              >
                {historyId}
              </motion.span>
            ))}
          </div>
        </Panel>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <Button onClick={() => window.location.assign("/upload")}>Analyze New Content</Button>
        <Button variant="ghost" onClick={() => window.print()}>
          Export as PDF
        </Button>
      </div>
    </div>
  );
}
