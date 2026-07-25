"use client";

import { useState } from "react";
import type {
  AccessTier,
  ExplanationType,
  QuestionRecord,
  SchemaType,
  UsageContext,
} from "@/types/admin";
import type { QuestionInput } from "@/lib/admin/questions";

const inputClass =
  "w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40";
const textareaClass = `${inputClass} min-h-[90px]`;
const labelClass = "text-xs font-medium text-muted-foreground";

const OPTION_IDS = ["A", "B", "C", "D"] as const;

interface QuestionFormProps {
  subjectId: string;
  chapterId: string;
  lessonId: string | null;
  subjectSchemaGroup: SchemaType;
  usageContext: UsageContext;
  initial?: QuestionRecord | null;
  onSubmit: (data: QuestionInput) => Promise<void>;
  onCancel: () => void;
}

export function QuestionForm({
  subjectId,
  chapterId,
  lessonId,
  subjectSchemaGroup,
  usageContext,
  initial,
  onSubmit,
  onCancel,
}: QuestionFormProps) {
  const [topic, setTopic] = useState(initial?.topic ?? "");
  const [tags, setTags] = useState(initial?.tags.join(", ") ?? "");
  const [accessTier, setAccessTier] = useState<AccessTier>(initial?.accessTier ?? "free");
  const [questionText, setQuestionText] = useState(initial?.questionText ?? "");
  const [options, setOptions] = useState<Record<"A" | "B" | "C" | "D", string>>({
    A: initial?.options.find((o) => o.id === "A")?.text ?? "",
    B: initial?.options.find((o) => o.id === "B")?.text ?? "",
    C: initial?.options.find((o) => o.id === "C")?.text ?? "",
    D: initial?.options.find((o) => o.id === "D")?.text ?? "",
  });
  const [correctOptionId, setCorrectOptionId] = useState<"A" | "B" | "C" | "D">(
    initial?.correctOptionId ?? "A"
  );
  const [marksCorrect, setMarksCorrect] = useState(initial?.marks.correct ?? 1);
  const [marksIncorrect, setMarksIncorrect] = useState(initial?.marks.incorrect ?? -0.25);
  const [explanationType, setExplanationType] = useState<ExplanationType>(
    initial?.explanationType ?? "option-feedback"
  );
  const [correctReason, setCorrectReason] = useState(initial?.explanation.correctReason ?? "");
  const [wrongReasons, setWrongReasons] = useState<Record<string, string>>(
    initial?.explanation.wrongReasons ?? {}
  );
  const [correctAnswerText, setCorrectAnswerText] = useState(
    initial?.explanation.correctAnswerText ?? ""
  );
  const [stepByStepExplanation, setStepByStepExplanation] = useState(
    initial?.explanation.stepByStepExplanation ?? ""
  );
  const [codeLanguage, setCodeLanguage] = useState(initial?.subjectMeta?.codeSnippet?.language ?? "");
  const [code, setCode] = useState(initial?.subjectMeta?.codeSnippet?.code ?? "");
  const [expectedOutput, setExpectedOutput] = useState(
    initial?.subjectMeta?.codeSnippet?.expectedOutput ?? ""
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const explanation =
      explanationType === "option-feedback"
        ? { type: "option-feedback" as const, correctReason, wrongReasons }
        : { type: "step-by-step" as const, correctAnswerText, stepByStepExplanation };

    const subjectMeta =
      code.trim().length > 0
        ? { codeSnippet: { language: codeLanguage, code, expectedOutput: expectedOutput || null } }
        : undefined;

    try {
      await onSubmit({
        subjectId,
        chapterId,
        lessonId,
        usageContext,
        explanationType,
        subjectSchemaGroup,
        topic,
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
        accessTier,
        questionText,
        options: OPTION_IDS.map((id) => ({ id, text: options[id] })),
        correctOptionId,
        marks: { correct: Number(marksCorrect), incorrect: Number(marksIncorrect) },
        explanation,
        ...(subjectMeta ? { subjectMeta } : {}),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save question");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground">
        {initial ? "Edit Question" : "New Question"} — {usageContext}
      </h3>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className={labelClass}>Topic</label>
          <input className={inputClass} value={topic} onChange={(e) => setTopic(e.target.value)} required />
        </div>
        <div className="flex flex-col gap-1">
          <label className={labelClass}>Tags (comma-separated)</label>
          <input className={inputClass} value={tags} onChange={(e) => setTags(e.target.value)} />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className={labelClass}>Question Text</label>
        <textarea
          className={textareaClass}
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        {OPTION_IDS.map((id) => (
          <div key={id} className="flex flex-col gap-1">
            <label className={labelClass}>
              Option {id}{" "}
              <input
                type="radio"
                name="correctOptionId"
                checked={correctOptionId === id}
                onChange={() => setCorrectOptionId(id)}
                className="ml-1 align-middle"
              />{" "}
              correct
            </label>
            <input
              className={inputClass}
              value={options[id]}
              onChange={(e) => setOptions((prev) => ({ ...prev, [id]: e.target.value }))}
              required
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className={labelClass}>Marks — Correct</label>
          <input
            type="number"
            step="0.25"
            className={inputClass}
            value={marksCorrect}
            onChange={(e) => setMarksCorrect(Number(e.target.value))}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className={labelClass}>Marks — Incorrect</label>
          <input
            type="number"
            step="0.25"
            className={inputClass}
            value={marksIncorrect}
            onChange={(e) => setMarksIncorrect(Number(e.target.value))}
          />
        </div>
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

      <div className="flex flex-col gap-2 rounded-lg border border-border-subtle p-3">
        <label className={labelClass}>Explanation Type</label>
        <div className="flex gap-4 text-sm text-foreground">
          <label className="flex items-center gap-1.5">
            <input
              type="radio"
              checked={explanationType === "option-feedback"}
              onChange={() => setExplanationType("option-feedback")}
            />
            Option feedback
          </label>
          <label className="flex items-center gap-1.5">
            <input
              type="radio"
              checked={explanationType === "step-by-step"}
              onChange={() => setExplanationType("step-by-step")}
            />
            Step-by-step
          </label>
        </div>

        {explanationType === "option-feedback" ? (
          <>
            <div className="flex flex-col gap-1">
              <label className={labelClass}>Correct Reason</label>
              <textarea
                className={textareaClass}
                value={correctReason}
                onChange={(e) => setCorrectReason(e.target.value)}
              />
            </div>
            {OPTION_IDS.filter((id) => id !== correctOptionId).map((id) => (
              <div key={id} className="flex flex-col gap-1">
                <label className={labelClass}>Why {id} is wrong</label>
                <input
                  className={inputClass}
                  value={wrongReasons[id] ?? ""}
                  onChange={(e) => setWrongReasons((prev) => ({ ...prev, [id]: e.target.value }))}
                />
              </div>
            ))}
          </>
        ) : (
          <>
            <div className="flex flex-col gap-1">
              <label className={labelClass}>Correct Answer Text</label>
              <input
                className={inputClass}
                value={correctAnswerText}
                onChange={(e) => setCorrectAnswerText(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className={labelClass}>Step-by-step Explanation</label>
              <textarea
                className={textareaClass}
                value={stepByStepExplanation}
                onChange={(e) => setStepByStepExplanation(e.target.value)}
              />
            </div>
          </>
        )}
      </div>

      <div className="flex flex-col gap-2 rounded-lg border border-border-subtle p-3">
        <label className={labelClass}>Code Snippet (optional)</label>
        <div className="grid grid-cols-2 gap-3">
          <input
            className={inputClass}
            placeholder="language (e.g. c, cpp)"
            value={codeLanguage}
            onChange={(e) => setCodeLanguage(e.target.value)}
          />
          <input
            className={inputClass}
            placeholder="expected output"
            value={expectedOutput}
            onChange={(e) => setExpectedOutput(e.target.value)}
          />
        </div>
        <textarea
          className={`${textareaClass} font-mono text-xs`}
          placeholder="code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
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
