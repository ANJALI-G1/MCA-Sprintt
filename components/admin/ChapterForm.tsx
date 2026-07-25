"use client";

import { useState } from "react";
import type { ChapterRecord } from "@/types/admin";
import type { ChapterInput } from "@/lib/admin/chapters";

const inputClass =
  "w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40";
const labelClass = "text-xs font-medium text-muted-foreground";

interface ChapterFormProps {
  subjectId: string;
  initial?: ChapterRecord | null;
  onSubmit: (data: ChapterInput) => Promise<void>;
  onCancel: () => void;
}

export function ChapterForm({ subjectId, initial, onSubmit, onCancel }: ChapterFormProps) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [order, setOrder] = useState(initial?.order ?? 1);
  const [totalParts, setTotalParts] = useState(initial?.totalParts ?? 5);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSubmit({
        subjectId,
        title,
        order: Number(order),
        totalParts: Number(totalParts),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save chapter");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground">
        {initial ? "Edit Chapter" : "New Chapter"}
      </h3>

      <div className="flex flex-col gap-1">
        <label className={labelClass}>Title</label>
        <input className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} required />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className={labelClass}>Order</label>
          <input
            type="number"
            className={inputClass}
            value={order}
            onChange={(e) => setOrder(Number(e.target.value))}
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className={labelClass}>Total Parts</label>
          <input
            type="number"
            className={inputClass}
            value={totalParts}
            onChange={(e) => setTotalParts(Number(e.target.value))}
            required
          />
        </div>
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
