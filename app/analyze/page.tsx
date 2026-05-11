"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { readDraft, removeDraft, saveResult } from "@/lib/analysis/client-store";
import type { AnalysisResult } from "@/types/analysis";

import { ThinkingSequence } from "@/components/analysis/thinking-sequence";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";

function AnalyzePageFallback() {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <section className="container py-14">
        <Panel className="mx-auto w-full max-w-xl border-white/10 bg-slate-950/45">
          <h1 className="text-xl font-semibold">Preparing analysis</h1>
          <p className="mt-2 text-sm text-slate-300">Loading your uploaded draft and AI pipeline...</p>
        </Panel>
      </section>
    </main>
  );
}

function AnalyzePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const [isRunning, setRunning] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError("Missing draft id. Please upload content again.");
      setRunning(false);
      return;
    }

    const draft = readDraft(id);
    if (!draft) {
      setError("Draft not found. Please upload content again.");
      setRunning(false);
    }
  }, [id]);

  const submitAnalysis = useCallback(async () => {
    if (!id) return;

    const draft = readDraft(id);
    if (!draft) {
      setError("Draft expired. Please upload content again.");
      setRunning(false);
      return;
    }

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });

      if (!response.ok) {
        throw new Error("Analysis request failed");
      }

      const result = (await response.json()) as AnalysisResult;
      saveResult(result);
      removeDraft(id);
      router.push(`/results/${result.id}`);
    } catch {
      setError("Analysis failed. Try once more.");
      setRunning(false);
    }
  }, [id, router]);

  return (
    <main className="min-h-screen">
      <SiteHeader />
      <section className="container py-14">
        {isRunning && !error ? (
          <ThinkingSequence onDone={submitAnalysis} />
        ) : (
          <Panel className="mx-auto w-full max-w-xl border-red-300/25 bg-red-500/10">
            <h1 className="text-xl font-semibold">Couldn’t finish analysis</h1>
            <p className="mt-2 text-sm text-slate-300">{error}</p>
            <div className="mt-6 flex gap-3">
              <Button onClick={() => router.push("/upload")}>Go to Upload</Button>
              <Button variant="ghost" onClick={() => router.push("/")}>Back Home</Button>
            </div>
          </Panel>
        )}
      </section>
    </main>
  );
}

export default function AnalyzePage() {
  return (
    <Suspense fallback={<AnalyzePageFallback />}>
      <AnalyzePageContent />
    </Suspense>
  );
}
