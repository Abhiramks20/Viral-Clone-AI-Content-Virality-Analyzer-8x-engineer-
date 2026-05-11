import { Panel } from "@/components/ui/panel";

const testimonials = [
  {
    name: "Maya Chen",
    role: "Short-form creator · 1.2M followers",
    quote:
      "ViralIQ feels like having a growth strategist review every draft before I post. My saves and shares jumped in a week.",
  },
  {
    name: "Arjun V",
    role: "Performance marketer",
    quote:
      "The hook diagnostics are freakishly useful. We now rewrite intros before editing the full cut.",
  },
  {
    name: "Leah Romero",
    role: "UGC agency founder",
    quote:
      "This is the first tool clients understand instantly: upload, analyze, improve, publish.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="container pb-24">
      <div className="mb-8 flex items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-violet-300">Social proof</p>
          <h2 className="mt-2 text-3xl font-semibold">Creators call ViralIQ their unfair advantage</h2>
        </div>
        <p className="hidden text-sm text-slate-400 md:block">Trusted by growth teams and solo creators alike</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((item) => (
          <Panel key={item.name} className="h-full border-white/10 bg-slate-950/45">
            <p className="text-sm leading-relaxed text-slate-200">“{item.quote}”</p>
            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="font-medium">{item.name}</p>
              <p className="text-xs text-slate-400">{item.role}</p>
            </div>
          </Panel>
        ))}
      </div>
    </section>
  );
}
