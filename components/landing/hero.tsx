"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";

const floatCards = [
  {
    title: "Hook Intelligence",
    value: "92/100",
    delta: "+18% first-3s retention",
    x: "10%",
    y: "24%",
  },
  {
    title: "Caption Upgrade",
    value: "x2.4 CTR",
    delta: "AI rewrite applied",
    x: "72%",
    y: "18%",
  },
  {
    title: "CTA Strength",
    value: "69 → 86",
    delta: "Urgency boosted",
    x: "66%",
    y: "64%",
  },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-16 md:pt-20">
      <div className="absolute inset-0 bg-aurora-grid opacity-70" />
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-violet-600/15 via-violet-600/5 to-transparent" />

      <div className="container relative z-10 pb-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <Badge className="mb-4" variant="gold">
            <Sparkles className="mr-2 size-3.5" /> Built for creators who play to win
          </Badge>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
          >
            Turn any short-form post into an
            <span className="text-gradient"> AI-powered viral playbook.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-6 max-w-2xl text-lg text-slate-300"
          >
            ViralIQ critiques your hook, predicts retention drop-offs, and rewrites your
            caption + CTA in seconds so every upload performs like a top creator.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-8 flex flex-wrap justify-center gap-3"
          >
            <Button asChild size="lg">
              <Link href="/upload">
                Analyze Content <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <Link href="#preview">See sample analysis</Link>
            </Button>
          </motion.div>

          <div className="mt-7 flex flex-wrap justify-center gap-3 text-xs text-slate-400">
            <Badge variant="muted">2M+ analyses simulated</Badge>
            <Badge variant="muted">Used by 10k+ creators</Badge>
            <Badge variant="muted">Avg score lift: +22%</Badge>
          </div>
        </div>

        <div className="relative mx-auto mt-14 h-[420px] max-w-5xl rounded-3xl border border-white/10 bg-slate-950/60 p-4 shadow-[0_0_0_1px_rgba(139,92,246,0.25),0_35px_80px_rgba(3,4,8,0.7)] backdrop-blur-xl md:h-[460px]">
          <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[linear-gradient(120deg,rgba(139,92,246,0.2),transparent_35%,rgba(245,158,11,0.1)_65%,transparent)]" />

          <Panel className="relative h-full overflow-hidden border-violet-300/20 bg-slate-950/35 p-6">
            <div className="grid h-full gap-5 md:grid-cols-[1.4fr_1fr]">
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
                <p className="text-xs uppercase tracking-[0.26em] text-slate-400">Live analyzer</p>
                <h3 className="mt-3 text-2xl font-semibold">Viral Score: 84 / 100</h3>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    ["Hook", "92"],
                    ["Retention", "77"],
                    ["Emotion", "88"],
                    ["CTA", "69"],
                  ].map(([label, score]) => (
                    <div key={label} className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                      <p className="text-xs text-slate-400">{label}</p>
                      <p className="mt-2 text-xl font-semibold">{score}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 h-24 rounded-xl border border-violet-300/15 bg-gradient-to-r from-violet-500/20 via-indigo-500/10 to-amber-400/10" />
              </div>

              <div className="space-y-3">
                {[
                  "Analyzing first 3-second hook architecture",
                  "Mapping emotional trigger profile",
                  "Benchmarking competitor style patterns",
                  "Generating high-conversion rewrite variants",
                ].map((item, i) => (
                  <div
                    key={item}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200"
                  >
                    <span className="mr-2 text-violet-300">0{i + 1}</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Panel>

          {floatCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: [0, -4, 0] }}
              transition={{
                delay: 0.35 + index * 0.16,
                duration: 5,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "mirror",
              }}
              className="absolute w-[190px] rounded-xl border border-white/15 bg-slate-950/65 p-3 shadow-glow"
              style={{ left: card.x, top: card.y }}
            >
              <p className="text-xs text-slate-400">{card.title}</p>
              <p className="mt-1 text-lg font-semibold text-violet-100">{card.value}</p>
              <p className="text-xs text-emerald-300">{card.delta}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
