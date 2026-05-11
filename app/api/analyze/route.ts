import { NextResponse } from "next/server";

import { generateAnalysis } from "@/lib/analysis/generate-analysis";
import type { AnalyzeInput } from "@/types/analysis";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as AnalyzeInput;

    if (!payload || (!payload.caption?.trim() && !payload.fileName)) {
      return NextResponse.json(
        { error: "Missing content to analyze." },
        { status: 400 },
      );
    }

    const result = generateAnalysis(payload);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Analysis engine failed. Please retry." },
      { status: 500 },
    );
  }
}
