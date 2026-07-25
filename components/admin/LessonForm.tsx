"use client";

import { useState } from "react";
import type { AccessTier, LessonExample, LessonRecord } from "@/types/admin";
import type { LessonInput } from "@/lib/admin/lessons";

const inputClass =
  "w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40";
const textareaClass = `${inputClass} min-h-[120px] font-mono text-xs leading-5`;
const labelClass = "text-xs font-medium text-muted-foreground";

interface LessonFormProps {
  chapterId: string;
  initial?: LessonRecord | null;
  onSubmit: (data: LessonInput) => Promise<void>;
  onCancel: () => void;
}

export function LessonForm({ chapterId, initial, onSubmit, onCancel }: LessonFormProps) {
  const [levelNumber, setLevelNumber] = useState(initial?.levelNumber ?? "L1");
  const [accessTier, setAccessTier] = useState<AccessTier>(initial?.accessTier ?? "free");
  const [studyContent, setStudyContent] = useState(initial?.content.studyContent ?? "");
  const [theoryNotes, setTheoryNotes] = useState(initial?.content.theoryNotes ?? "");
  const [examples, setExamples] = useState<LessonExample[]>(initial?.content.examples ?? []);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function updateExample(index: number, field: keyof LessonExample, value: string) {
    setExamples((prev) => prev.map((ex, i) => (i === index ? { ...ex, [field]: value } : ex)));
  }

  function removeExample(index: number) {
    setExamples((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSubmit({
        chapterId,
        levelNumber,
        accessTier,
        content: { studyContent, theoryNotes, examples },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save lesson");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground">{initial ? "Edit Lesson" : "New Lesson"}</h3>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className={labelClass}>Level Number (e.g. L1, L2...)</label>
          <input
            className={inputClass}
            value={levelNumber}
            onChange={(e) => setLevelNumber(e.target.value)}
            placeholder="L1"
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className={labelClass}>Access Tier</label>
          <select
            className={inputClass}
            value={accessTier}
            onChange={(e) => setAccessTier(e.target.value as AccessTier)}
          >
            <option value="free">free</option>
            <option value="premium">premium</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className={labelClass}>Study Content</label>
        <textarea
          className={textareaClass}
          value={studyContent}
          onChange={(e) => setStudyContent(e.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className={labelClass}>Theory Notes</label>
        <textarea
          className={textareaClass}
          value={theoryNotes}
          onChange={(e) => setTheoryNotes(e.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <label className={labelClass}>Examples</label>
          <button
            type="button"
            onClick={() => setExamples((prev) => [...prev, { title: "", body: "" }])}
            className="rounded-lg border border-border px-3 py-1 text-xs font-medium text-foreground hover:bg-muted"
          >
            + Add Example
          </button>
        </div>
        {examples.map((ex, i) => (
          <div key={i} className="flex flex-col gap-2 rounded-lg border border-border-subtle p-3">
            <input
              className={inputClass}
              placeholder="Example title"
              value={ex.title}
              onChange={(e) => updateExample(i, "title", e.target.value)}
            />
            <textarea
              className={textareaClass}
              placeholder="Example body / code"
              value={ex.body}
              onChange={(e) => updateExample(i, "body", e.target.value)}
            />
            <button
              type="button"
              onClick={() => removeExample(i)}
              className="self-start text-xs font-medium text-error hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {error && <p className="text-sm text-error">{error}</p>}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:brightness-110 disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
