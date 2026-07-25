"use client";

import { useState } from "react";
import type { SchemaType, SubjectRecord } from "@/types/admin";
import type { SubjectInput } from "@/lib/admin/subjects";

const inputClass =
  "w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40";
const labelClass = "text-xs font-medium text-muted-foreground";

interface SubjectFormProps {
  initial?: SubjectRecord | null;
  onSubmit: (data: SubjectInput) => Promise<void>;
  onCancel: () => void;
}

export function SubjectForm({ initial, onSubmit, onCancel }: SubjectFormProps) {
  const [examCode, setExamCode] = useState(initial?.examCode ?? "IGDTUW_MCA");
  const [subjectCode, setSubjectCode] = useState(initial?.subjectCode ?? "");
  const [name, setName] = useState(initial?.name ?? "");
  const [schemaType, setSchemaType] = useState<SchemaType>(
    initial?.schemaType ?? "TYPE_1_TECHNICAL_LANGUAGE"
  );
  const [order, setOrder] = useState(initial?.order ?? 1);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSubmit({ examCode, subjectCode, name, schemaType, order: Number(order) });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save subject");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground">
        {initial ? "Edit Subject" : "New Subject"}
      </h3>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className={labelClass}>Exam Code</label>
          <input className={inputClass} value={examCode} onChange={(e) => setExamCode(e.target.value)} required />
        </div>
        <div className="flex flex-col gap-1">
          <label className={labelClass}>Subject Code</label>
          <input
            className={inputClass}
            value={subjectCode}
            onChange={(e) => setSubjectCode(e.target.value)}
            placeholder="e.g. cpp"
            required
          />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className={labelClass}>Name</label>
        <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} required />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className={labelClass}>Schema Type</label>
          <select
            className={inputClass}
            value={schemaType}
            onChange={(e) => setSchemaType(e.target.value as SchemaType)}
          >
            <option value="TYPE_1_TECHNICAL_LANGUAGE">TYPE_1_TECHNICAL_LANGUAGE</option>
            <option value="TYPE_2_MATH_LR">TYPE_2_MATH_LR</option>
          </select>
        </div>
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
