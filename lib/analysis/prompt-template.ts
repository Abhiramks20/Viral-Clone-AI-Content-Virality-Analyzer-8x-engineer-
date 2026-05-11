import type { AnalyzeInput } from "@/types/analysis";

export function buildCritiquePrompt(input: AnalyzeInput) {
  return {
    system:
      "You are ViralIQ, an elite short-form content strategist. Analyze using viral content psychology and return objective-looking creator critique, never claim guaranteed virality.",
    user: {
      task: "Analyze this content for hook, retention, pacing, emotional impact, CTA, caption quality, and shareability.",
      contentType: input.contentType,
      caption: input.caption,
      transcript: input.transcript ?? "",
      durationSec: input.durationSec ?? null,
      fileName: input.fileName ?? null,
      outputFormat: {
        overallScore: "number 0-100",
        hookScore: "number 0-100",
        retentionScore: "number 0-100",
        emotionalImpact: "number 0-100",
        ctaStrength: "number 0-100",
        pacingScore: "number 0-100",
        thumbnailScore: "number 0-100",
        shareabilityScore: "number 0-100",
        captionQuality: "number 0-100",
        curiosityGap: "number 0-100",
        strengths: "string[]",
        weaknesses: "string[]",
        suggestions: "string[]",
        optimizedCaption: "string",
        hashtags: "string[]",
        competitorComparison: "string",
        thumbnailFeedback: "string[]",
        hookRewrites: "string[]",
        ctaRewrites: "string[]"
      }
    }
  };
}
