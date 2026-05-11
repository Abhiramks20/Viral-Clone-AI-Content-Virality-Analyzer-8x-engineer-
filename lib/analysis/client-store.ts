import type { AnalysisResult, UploadDraft } from "@/types/analysis";

const RESULT_KEY = "viraliq:results";
const DRAFT_PREFIX = "viraliq:draft:";

function readJson<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function saveDraft(draft: UploadDraft) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(`${DRAFT_PREFIX}${draft.id}`, JSON.stringify(draft));
}

export function readDraft(id: string): UploadDraft | null {
  if (typeof window === "undefined") return null;
  return readJson<UploadDraft>(window.localStorage.getItem(`${DRAFT_PREFIX}${id}`));
}

export function removeDraft(id: string) {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(`${DRAFT_PREFIX}${id}`);
}

export function readAllResults(): AnalysisResult[] {
  if (typeof window === "undefined") return [];
  return readJson<AnalysisResult[]>(window.localStorage.getItem(RESULT_KEY)) ?? [];
}

export function saveResult(result: AnalysisResult) {
  if (typeof window === "undefined") return;

  const current = readAllResults().filter((item) => item.id !== result.id);
  const next = [result, ...current].slice(0, 30);
  window.localStorage.setItem(RESULT_KEY, JSON.stringify(next));
}

export function readResult(id: string): AnalysisResult | null {
  const all = readAllResults();
  return all.find((item) => item.id === id) ?? null;
}
