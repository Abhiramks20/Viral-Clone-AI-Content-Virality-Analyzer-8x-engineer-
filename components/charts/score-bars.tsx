"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface ScoreBarsProps {
  data: Array<{ metric: string; score: number }>;
}

export function ScoreBars({ data }: ScoreBarsProps) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 8, left: 0, bottom: 4 }}>
          <CartesianGrid stroke="rgba(148,163,184,0.16)" horizontal={false} />
          <XAxis type="number" domain={[0, 100]} stroke="#94a3b8" tick={{ fontSize: 12 }} />
          <YAxis
            type="category"
            dataKey="metric"
            width={78}
            stroke="#94a3b8"
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#020617",
              border: "1px solid rgba(148,163,184,0.2)",
              borderRadius: "0.75rem",
              color: "#e2e8f0",
            }}
          />
          <Bar dataKey="score" fill="url(#barGradient)" radius={[0, 8, 8, 0]}>
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
