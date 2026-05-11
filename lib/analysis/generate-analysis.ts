import type { AnalysisResult, AnalyzeInput, RetentionPoint } from "@/types/analysis";

import { buildCritiquePrompt } from "@/lib/analysis/prompt-template";

const strengthPool = [
  "Strong visual contrast creates immediate attention.",
  "Your opening line carries a clear curiosity gap.",
  "Emotional language matches high-share creator patterns.",
  "The pacing keeps cognitive load low and skimmable.",
  "CTA is direct and easy to act on.",
  "Narrative arc resolves with a satisfying payoff.",
];

const weaknessPool = [
  "The first 2 seconds need more tension.",
  "Mid-section pacing dips and risks scroll-away.",
  "Caption starts generic before value appears.",
  "CTA sounds optional instead of urgent.",
  "Thumbnail text density reduces instant readability.",
  "Emotion peaks late instead of early.",
];

const suggestionPool = [
  "Open with a hard claim before context to increase watch-through.",
  "Cut 10-15% of setup lines and move payoff earlier.",
  "Use a binary CTA: 'comment X or skip' to trigger response.",
  "Add one pattern interrupt around the 6s mark.",
  "Swap generic nouns for concrete outcomes in your caption.",
  "Increase hook contrast with a before/after framing.",
];

function clamp(value: number, min = 1, max = 99) {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function hashSeed(input: string) {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function pickSet(pool: string[], seed: number, size: number) {
  const picks: string[] = [];
  for (let i = 0; i < size; i += 1) {
    const idx = (seed + i * 7) % pool.length;
    picks.push(pool[idx]);
  }
  return picks;
}

function makeRetentionCurve(seed: number): RetentionPoint[] {
  const points: RetentionPoint[] = [];
  let value = 90 - (seed % 10);

  for (let second = 0; second <= 24; second += 3) {
    const variance = ((seed + second * 13) % 9) - 4;
    value = clamp(value - 2 + variance * 0.4, 35, 95);
    points.push({ second, value });
  }

  return points;
}

function extractKeywords(caption: string) {
  return caption
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 3)
    .slice(0, 5);
}

function makeHashtags(caption: string) {
  const keywords = extractKeywords(caption);
  const base = ["#viral", "#creatorgrowth", "#contentstrategy"];
  const keywordTags = keywords.map((word) => `#${word}`);
  return [...new Set([...keywordTags, ...base, "#hook", "#reels"])]
    .slice(0, 8)
    .map((tag) => tag.replace(/##+/g, "#"));
}

function makeOptimizedCaption(caption: string) {
  const trimmed = caption.trim();
  if (!trimmed) {
    return "Stop scrolling: this one change can lift your retention in under 10 seconds. Save this and test it today.";
  }

  return `Stop scrolling: ${trimmed.replace(/\.$/, "")}. Watch till the end for the exact framework and comment \"PLAYBOOK\" for the checklist.`;
}

export function generateAnalysis(input: AnalyzeInput): AnalysisResult {
  const prompt = buildCritiquePrompt(input);
  const seed = hashSeed(
    `${input.caption}|${input.contentType}|${input.fileName ?? ""}|${input.durationSec ?? 0}`,
  );

  const base = 68 + (seed % 18);
  const hookScore = clamp(base + ((seed % 9) - 3));
  const retentionScore = clamp(base - 6 + (((seed >> 2) % 11) - 4));
  const emotionalImpact = clamp(base + 2 + (((seed >> 3) % 8) - 4));
  const ctaStrength = clamp(base - 8 + (((seed >> 4) % 10) - 5));
  const pacingScore = clamp(base - 3 + (((seed >> 5) % 8) - 4));
  const thumbnailScore = clamp(base - 2 + (((seed >> 6) % 12) - 5));
  const shareabilityScore = clamp(base + (((seed >> 7) % 10) - 4));
  const captionQuality = clamp(base - 1 + (((seed >> 8) % 8) - 3));
  const curiosityGap = clamp(base + 1 + (((seed >> 9) % 10) - 4));

  const overallScore = clamp(
    hookScore * 0.18 +
      retentionScore * 0.2 +
      emotionalImpact * 0.14 +
      ctaStrength * 0.1 +
      pacingScore * 0.1 +
      thumbnailScore * 0.1 +
      shareabilityScore * 0.1 +
      captionQuality * 0.08,
  );

  const competitorDelta = clamp(((seed >> 10) % 28) - 6, -18, 32);
  const trendDescriptor =
    competitorDelta >= 0
      ? `${competitorDelta}% more curiosity-driven`
      : `${Math.abs(competitorDelta)}% less curiosity-driven`;

  const id = `viq_${Date.now().toString(36)}_${(seed % 999).toString().padStart(3, "0")}`;

  const strengths = pickSet(strengthPool, seed, 3);
  const weaknesses = pickSet(weaknessPool, seed + 3, 3);
  const suggestions = pickSet(suggestionPool, seed + 1, 4);

  const result: AnalysisResult = {
    id,
    createdAt: new Date().toISOString(),
    contentType: input.contentType,
    originalCaption: input.caption,
    sourceFileName: input.fileName,
    overallScore,
    hookScore,
    retentionScore,
    emotionalImpact,
    ctaStrength,
    pacingScore,
    thumbnailScore,
    shareabilityScore,
    captionQuality,
    curiosityGap,
    strengths,
    weaknesses,
    suggestions,
    optimizedCaption: makeOptimizedCaption(input.caption),
    hashtags: makeHashtags(input.caption),
    competitorComparison: `Compared to top-performing creators in this niche, your intro is ${trendDescriptor}. Tightening the first two lines and adding a sharper payoff can close this gap quickly.`,
    thumbnailFeedback: [
      "Increase subject-background contrast in the first frame.",
      "Keep on-screen text under six words for mobile readability.",
      "Push a stronger emotional expression in the hero visual.",
    ],
    timeline: [
      {
        time: "0:02",
        note: "Hook lands, but stakes can be clearer.",
        impact: "high",
      },
      {
        time: "0:08",
        note: "Pacing softens; add a pattern interrupt.",
        impact: "medium",
      },
      {
        time: "0:14",
        note: "Value spike appears and re-engages viewers.",
        impact: "high",
      },
      {
        time: "0:21",
        note: "CTA appears late relative to retention drop.",
        impact: "low",
      },
    ],
    radar: [
      { metric: "Hook", score: hookScore },
      { metric: "Emotion", score: emotionalImpact },
      { metric: "Retention", score: retentionScore },
      { metric: "CTA", score: ctaStrength },
      { metric: "Share", score: shareabilityScore },
      { metric: "Pacing", score: pacingScore },
    ],
    retentionCurve: makeRetentionCurve(seed),
    hookRewrites: [
      "Most creators waste the first 3 seconds. Here is the exact line that keeps people watching.",
      "If your views stall, this 10-second hook framework changes everything.",
      "I tested 27 hooks. This one increased completion rate the fastest.",
    ],
    ctaRewrites: [
      "Comment 'VIRAL' and I will send the exact script format.",
      "Save this now, test it tonight, and DM me your retention curve.",
      "Want part two? Drop your niche in one word below.",
    ],
  };

  return {
    ...result,
    suggestions: [
      `Prompt basis: ${prompt.system}`,
      ...result.suggestions,
    ],
  };
}
