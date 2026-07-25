"use client";

import { useEffect, useState } from "react";
import { listQuestions } from "@/lib/admin/questions";
import type { QuestionRecord, QuizType } from "@/types/admin";
import type { QuizInput } from "@/lib/admin/quizzes";

const inputClass =
  "w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40";
const labelClass = "text-xs font-medium text-muted-foreground";

interface QuizFormProps {
  chapterId: string;
  /** "" if no lesson selected in the scope selector above the form. */
  lessonId: string;
  onSubmit: (data: QuizInput) => Promise<void>;
  onCancel: () => void;
}

export function QuizForm({ chapterId, lessonId, onSubmit, onCancel }: QuizFormProps) {
  const [quizType, setQuizType] = useState<QuizType>(lessonId ? "partQuiz" : "chapterAssessment");
  const [questions, setQuestions] = useState<QuestionRecord[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [durationMinutes, setDurationMinutes] = useState<number | "">("");
  const [marksCorrect, setMarksCorrect] = useState(1);
  const [marksIncorrect, setMarksIncorrect] = useState(-0.25);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.resolve().then(() => {
      setSelectedIds([]);
      if (!chapterId) {
        setQuestions([]);
        return;
      }
      if (quizType === "partQuiz") {
        if (!lessonId) {
          setQuestions([]);
          return;
        }
        listQuestions({ chapterId, lessonId, usageContext: "partQuiz" }).then((res) =>
          setQuestions(res.questions)
        );
      } else {
        listQuestions({ chapterId, usageContext: "chapterAssessment" }).then((res) =>
          setQuestions(res.questions.filter((q) => !q.lessonId))
        );
      }
    });
  }, [chapterId, lessonId, quizType]);

  function toggle(id: string) {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (selectedIds.length === 0) {
      setError("Select at least one question.");
      return;
    }
    if (quizType === "partQuiz" && !lessonId) {
      setError("Select a lesson above — a part quiz needs one.");
      return;
    }

    setSaving(true);
    try {
      await onSubmit({
        chapterId,
        lessonId: quizType === "partQuiz" ? lessonId : null,
        quizType,
        totalQuestions: selectedIds.length,
        totalMarks: selectedIds.length,
        durationMinutes: durationMinutes === "" ? null : Number(durationMinutes),
        marksScheme: { correct: Number(marksCorrect), incorrect: Number(marksIncorrect) },
        questionIds: selectedIds,
        unlockRule: quizType === "partQuiz" ? "previousQuizPassed" : "allLessonsAndQuizzesComplete",
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create quiz");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground">New Quiz</h3>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className={labelClass}>Quiz Type</label>
          <select
            className={inputClass}
            value={quizType}
            onChange={(e) => setQuizType(e.target.value as QuizType)}
          >
            <option value="partQuiz">partQuiz (needs a lesson selected above)</option>
            <option value="chapterAssessment">chapterAssessment</option>
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className={labelClass}>Duration (minutes, optional)</label>
          <input
            type="number"
            className={inputClass}
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(e.target.value === "" ? "" : Number(e.target.value))}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className={labelClass}>Marks Scheme — Correct</label>
          <input
            type="number"
            step="0.25"
            className={inputClass}
            value={marksCorrect}
            onChange={(e) => setMarksCorrect(Number(e.target.value))}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className={labelClass}>Marks Scheme — Incorrect</label>
          <input
            type="number"
            step="0.25"
            className={inputClass}
            value={marksIncorrect}
            onChange={(e) => setMarksIncorrect(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className={labelClass}>
          Questions ({selectedIds.length} selected, {questions.length} available)
        </label>
        {questions.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border bg-muted/40 px-4 py-6 text-center text-sm text-muted-foreground">
            No matching questions found. Create some {quizType === "partQuiz" ? "partQuiz" : "chapterAssessment"}{" "}
            questions for this {quizType === "partQuiz" ? "lesson" : "chapter"} first.
          </p>
        ) : (
          <div className="flex max-h-72 flex-col gap-1 overflow-y-auto rounded-lg border border-border p-2">
            {questions.map((q) => (
              <label
                key={q._id}
                className="flex cursor-pointer items-start gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-muted"
              >
                <input
                  type="checkbox"
                  className="mt-1"
                  checked={selectedIds.includes(q._id)}
                  onChange={() => toggle(q._id)}
                />
                <span className="text-foreground">
                  <span className="font-medium">{q.topic}</span> — {q.questionText.slice(0, 80)}
                  {q.questionText.length > 80 ? "..." : ""}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {error && <p className="text-sm text-error">{error}</p>}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:brightness-110 disabled:opacity-60"
        >
          {saving ? "Creating..." : "Create Quiz"}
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
