export type ContentType = "video" | "image" | "caption";

export interface AnalyzeInput {
  caption: string;
  contentType: ContentType;
  fileName?: string;
  fileSize?: number;
  durationSec?: number;
  transcript?: string;
}

export interface UploadDraft extends AnalyzeInput {
  id: string;
  createdAt: string;
}

export interface TimelinePoint {
  time: string;
  note: string;
  impact: "high" | "medium" | "low";
}

export interface RadarMetric {
  metric: string;
  score: number;
}

export interface RetentionPoint {
  second: number;
  value: number;
}

export interface AnalysisResult {
  id: string;
  createdAt: string;
  contentType: ContentType;
  originalCaption: string;
  sourceFileName?: string;
  overallScore: number;
  hookScore: number;
  retentionScore: number;
  emotionalImpact: number;
  ctaStrength: number;
  pacingScore: number;
  thumbnailScore: number;
  shareabilityScore: number;
  captionQuality: number;
  curiosityGap: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  optimizedCaption: string;
  hashtags: string[];
  competitorComparison: string;
  thumbnailFeedback: string[];
  timeline: TimelinePoint[];
  radar: RadarMetric[];
  retentionCurve: RetentionPoint[];
  hookRewrites: string[];
  ctaRewrites: string[];
}
