"use client";

import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";

import type { RadarMetric } from "@/types/analysis";

interface ViralityRadarProps {
  data: RadarMetric[];
}

export function ViralityRadar({ data }: ViralityRadarProps) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="78%">
          <defs>
            <linearGradient id="radarFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.5} />
              <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.18} />
            </linearGradient>
          </defs>
          <PolarGrid stroke="rgba(148,163,184,0.25)" />
          <PolarAngleAxis dataKey="metric" tick={{ fill: "#cbd5e1", fontSize: 12 }} />
          <Radar
            dataKey="score"
            stroke="#c4b5fd"
            fill="url(#radarFill)"
            fillOpacity={1}
            strokeWidth={2}
            dot={{ fill: "#e0e7ff", strokeWidth: 0, r: 3 }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
