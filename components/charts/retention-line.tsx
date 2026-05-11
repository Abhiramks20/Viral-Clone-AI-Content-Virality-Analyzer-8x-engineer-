"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import type { RetentionPoint } from "@/types/analysis";

interface RetentionLineProps {
  data: RetentionPoint[];
}

export function RetentionLine({ data }: RetentionLineProps) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="retention" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.45} />
              <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(148,163,184,0.2)" vertical={false} />
          <XAxis
            dataKey="second"
            stroke="#94a3b8"
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => `${value}s`}
          />
          <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} domain={[0, 100]} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#020617",
              border: "1px solid rgba(148,163,184,0.2)",
              borderRadius: "0.75rem",
              color: "#e2e8f0",
            }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#22d3ee"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#retention)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
