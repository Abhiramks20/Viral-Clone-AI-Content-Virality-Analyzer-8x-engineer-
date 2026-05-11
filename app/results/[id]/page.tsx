"use client";

import { useMemo } from "react";
import { useParams, useRouter } from "next/navigation";

import { readAllResults, readResult } from "@/lib/analysis/client-store";

import { ResultsView } from "@/components/dashboard/results-view";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";

export default function ResultsPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params.id;

  const result = useMemo(() => readResult(id), [id]);
  const history = useMemo(() => readAllResults().map((item) => item.id).slice(0, 8), []);

  return (
    <main className="min-h-screen">
      <SiteHeader />

      <section className="container py-12">
        {result ? (
          <ResultsView result={result} recentIds={history} />
        ) : (
          <Panel className="mx-auto w-full max-w-xl border-white/10 bg-slate-950/50">
            <h1 className="text-xl font-semibold">Result not found</h1>
            <p className="mt-2 text-sm text-slate-300">
              This analysis may have expired from local history. Upload again to generate a new report.
            </p>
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
