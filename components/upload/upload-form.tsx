"use client";

import { useEffect, useMemo, useState, type DragEvent } from "react";
import { useRouter } from "next/navigation";
import { FileUp, ImageIcon, Type, Video } from "lucide-react";

import { saveDraft } from "@/lib/analysis/client-store";
import type { ContentType, UploadDraft } from "@/types/analysis";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";

function inferContentType(file: File | null, caption: string): ContentType {
  if (file?.type.startsWith("video/")) return "video";
  if (file?.type.startsWith("image/")) return "image";
  return caption.trim() ? "caption" : "image";
}

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function UploadForm() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [caption, setCaption] = useState("");
  const [isDragging, setDragging] = useState(false);
  const [isSubmitting, setSubmitting] = useState(false);

  const filePreview = useMemo(() => {
    if (!file) return null;
    return URL.createObjectURL(file);
  }, [file]);

  useEffect(() => {
    if (!filePreview) return;
    return () => {
      URL.revokeObjectURL(filePreview);
    };
  }, [filePreview]);

  const contentType = inferContentType(file, caption);

  const handleFile = (nextFile: File | null) => {
    if (!nextFile) return;
    const supported = nextFile.type.startsWith("video/") || nextFile.type.startsWith("image/");
    if (!supported) return;
    setFile(nextFile);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    handleFile(event.dataTransfer.files?.[0] ?? null);
  };

  const handleSubmit = () => {
    if (!file && !caption.trim()) return;

    setSubmitting(true);

    const id = `draft_${Date.now().toString(36)}`;
    const draft: UploadDraft = {
      id,
      createdAt: new Date().toISOString(),
      caption,
      contentType,
      fileName: file?.name,
      fileSize: file?.size,
      durationSec: contentType === "video" ? 24 : undefined,
      transcript: caption,
    };

    saveDraft(draft);
    router.push(`/analyze?id=${id}`);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <Panel className="border-violet-300/20 bg-slate-950/55 p-6">
        <p className="text-xs uppercase tracking-[0.24em] text-violet-300">Upload Studio</p>
        <h1 className="mt-2 text-3xl font-semibold">Drop your reel, short, or image</h1>
        <p className="mt-2 text-sm text-slate-300">
          ViralIQ runs hook diagnostics, pacing critique, and rewrite generation in one pass.
        </p>

        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`mt-6 rounded-2xl border border-dashed p-8 transition ${
            isDragging
              ? "border-violet-300 bg-violet-500/12"
              : "border-white/20 bg-gradient-to-br from-white/[0.03] to-violet-500/[0.08]"
          }`}
        >
          <div className="flex flex-col items-center text-center">
            <div className="flex size-16 items-center justify-center rounded-2xl border border-violet-300/30 bg-violet-500/15 text-violet-100 shadow-glow">
              <FileUp className="size-6" />
            </div>
            <p className="mt-4 text-base font-medium">Drag & drop your file here</p>
            <p className="mt-1 text-sm text-slate-400">Supports MP4, MOV, PNG, JPG</p>

            <label className="mt-5 cursor-pointer rounded-lg border border-white/20 px-4 py-2 text-sm text-slate-200 transition hover:border-violet-300/50 hover:bg-violet-500/10">
              Browse file
              <input
                type="file"
                className="hidden"
                accept="video/*,image/*"
                onChange={(event) => handleFile(event.target.files?.[0] ?? null)}
              />
            </label>
          </div>
        </div>

        <div className="mt-5">
          <label className="mb-2 block text-sm font-medium text-slate-200">
            Caption or transcript (optional)
          </label>
          <textarea
            value={caption}
            onChange={(event) => setCaption(event.target.value)}
            rows={6}
            placeholder="Paste your caption, hook line, or transcript..."
            className="focus-ring w-full resize-none rounded-xl border border-white/15 bg-white/[0.02] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500"
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button size="lg" onClick={handleSubmit} disabled={isSubmitting || (!file && !caption.trim())}>
            {isSubmitting ? "Preparing Analysis..." : "Analyze with ViralIQ"}
          </Button>
          <Button variant="ghost" size="lg" onClick={() => { setFile(null); setCaption(""); }}>
            Reset
          </Button>
        </div>
      </Panel>

      <Panel className="border-white/10 bg-slate-950/45 p-5">
        <p className="text-sm font-medium text-slate-100">Content Summary</p>

        {file ? (
          <div className="mt-4 space-y-3">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-black/30">
              {file.type.startsWith("image/") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={filePreview ?? ""} alt={file.name} className="h-44 w-full object-cover" />
              ) : (
                <video src={filePreview ?? ""} className="h-44 w-full object-cover" muted autoPlay loop />
              )}
            </div>
            <div className="space-y-2 text-sm text-slate-300">
              <p className="truncate">{file.name}</p>
              <p>{formatSize(file.size)}</p>
              <div className="flex items-center gap-2">
                {contentType === "video" ? (
                  <Video className="size-4 text-cyan-300" />
                ) : contentType === "image" ? (
                  <ImageIcon className="size-4 text-violet-300" />
                ) : (
                  <Type className="size-4 text-amber-300" />
                )}
                <span className="capitalize">{contentType}</span>
              </div>
            </div>
          </div>
        ) : (
          <p className="mt-4 text-sm text-slate-400">No file selected yet.</p>
        )}

        <div className="mt-6 space-y-2">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Analysis modules</p>
          <div className="flex flex-wrap gap-2">
            <Badge>Hook Score</Badge>
            <Badge>Retention</Badge>
            <Badge>Pacing</Badge>
            <Badge>CTA Strength</Badge>
            <Badge>Hashtag Rewrites</Badge>
          </div>
        </div>
      </Panel>
    </div>
  );
}
