"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

import { Panel } from "@/components/ui/panel";

const stages = [
  "Extracting key frames and context",
  "Analyzing first 3-second hook architecture",
  "Modeling retention and pacing risk",
  "Scoring emotional and CTA impact",
  "Benchmarking against top creator patterns",
  "Generating optimized caption and hashtags",
];

interface ThinkingSequenceProps {
  onDone: () => void;
}

export function ThinkingSequence({ onDone }: ThinkingSequenceProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => {
        if (prev >= stages.length - 1) {
          clearInterval(timer);
          setTimeout(onDone, 650);
          return prev;
        }
        return prev + 1;
      });
    }, 820);

    return () => clearInterval(timer);
  }, [onDone]);

  const progress = useMemo(
    () => Math.round(((current + 1) / stages.length) * 100),
    [current],
  );

  return (
    <Panel className="mx-auto w-full max-w-2xl border-violet-300/25 bg-slate-950/55 p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">ViralIQ AI Engine</h1>
        <div className="rounded-full border border-violet-300/35 bg-violet-500/15 px-3 py-1 text-xs text-violet-100">
          <Sparkles className="mr-1 inline size-3.5" /> Live analysis mode
        </div>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-800">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-amber-300"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.45 }}
        />
      </div>
      <p className="mt-2 text-xs text-slate-400">{progress}% complete</p>

      <div className="mt-6 space-y-3">
        {stages.map((stage, index) => {
          const isDone = index <= current;
          return (
            <motion.div
              key={stage}
              initial={{ opacity: 0.3, x: -8 }}
              animate={{ opacity: isDone ? 1 : 0.35, x: 0 }}
              className={`rounded-xl border px-4 py-3 text-sm transition ${
                isDone
                  ? "border-violet-300/35 bg-violet-500/12 text-violet-50"
                  : "border-white/10 bg-white/[0.02] text-slate-400"
              }`}
            >
              <span className="mr-2 text-xs">{isDone ? "✓" : "…"}</span>
              {stage}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-3 gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="h-16 rounded-lg border border-violet-300/20 bg-gradient-to-r from-violet-500/10 via-indigo-500/8 to-cyan-500/10"
          />
        ))}
      </div>
    </Panel>
  );
}
