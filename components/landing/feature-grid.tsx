import { BrainCircuit, Camera, Film, MessageSquareQuote, TrendingUp } from "lucide-react";

import { Panel } from "@/components/ui/panel";

const features = [
  {
    title: "Hook Analysis",
    description: "Diagnose first-3-second tension, curiosity, and thumb-stop strength.",
    icon: BrainCircuit,
  },
  {
    title: "Retention Forecast",
    description: "Visual drop-off timeline with actionable pacing interventions.",
    icon: Film,
  },
  {
    title: "Thumbnail Intelligence",
    description: "Contrast, readability, composition, and emotional trigger critiques.",
    icon: Camera,
  },
  {
    title: "AI Rewrite Engine",
    description: "Generate stronger hooks, CTAs, captions, and conversion copy.",
    icon: MessageSquareQuote,
  },
  {
    title: "Competitor Benchmark",
    description: "Compare against top-performing creator style patterns in your niche.",
    icon: TrendingUp,
  },
];

export function FeatureGrid() {
  return (
    <section className="container py-20">
      <div className="mb-10 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.24em] text-violet-300">Capabilities</p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Everything needed for a winning creator critique loop</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Panel
              key={feature.title}
              className="group h-full min-h-40 border-white/10 bg-slate-950/40 transition hover:border-violet-300/35 hover:bg-violet-500/[0.08]"
            >
              <div className="flex size-10 items-center justify-center rounded-lg border border-violet-300/30 bg-violet-500/15 text-violet-200 transition group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.35)]">
                <Icon className="size-4" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{feature.description}</p>
            </Panel>
          );
        })}
      </div>
    </section>
  );
}
