"use client";

import { useEffect, useState } from "react";
import { AdminTable } from "@/components/admin/AdminTable";
import { QuestionForm } from "@/components/admin/QuestionForm";
import { EMPTY_SCOPE, ScopeSelector, type ScopeValue } from "@/components/admin/ScopeSelector";
import { apiFetch } from "@/lib/api/client";
import {
  createQuestion,
  deleteQuestion,
  listQuestions,
  updateQuestion,
  type QuestionInput,
} from "@/lib/admin/questions";
import type { QuestionRecord, SchemaType, SubjectRecord, UsageContext } from "@/types/admin";

const USAGE_CONTEXTS: UsageContext[] = ["practice", "partQuiz", "chapterAssessment"];

export default function QuestionsPage() {
  const [scope, setScope] = useState<ScopeValue>(EMPTY_SCOPE);
  const [usageContext, setUsageContext] = useState<UsageContext>("practice");
  const [schemaType, setSchemaType] = useState<SchemaType>("TYPE_1_TECHNICAL_LANGUAGE");
  const [questions, setQuestions] = useState<QuestionRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState<QuestionRecord | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!scope.subjectId) return;
    apiFetch<{ subject: SubjectRecord }>(`/api/subjects/${scope.subjectId}`).then((res) =>
      setSchemaType(res.subject.schemaType)
    );
  }, [scope.subjectId]);

  function refresh() {
    if (!scope.chapterId) {
      setQuestions([]);
      return;
    }
    setLoading(true);
    listQuestions({
      chapterId: scope.chapterId,
      lessonId: usageContext === "chapterAssessment" ? undefined : scope.lessonId || undefined,
      usageContext,
    })
      .then((res) => setQuestions(res.questions))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load questions"))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    Promise.resolve().then(refresh);
  }, [scope.chapterId, scope.lessonId, usageContext]);

  const effectiveLessonId = usageContext === "chapterAssessment" ? null : scope.lessonId || null;
  const canCreate =
    scope.subjectId && scope.chapterId && (usageContext === "chapterAssessment" || scope.lessonId);

  async function handleCreate(data: QuestionInput) {
    await createQuestion(data);
    setShowForm(false);
    refresh();
  }

  async function handleUpdate(data: QuestionInput) {
    if (!editing) return;
    await updateQuestion(editing._id, data);
    setEditing(null);
    refresh();
  }

  async function handleDelete(question: QuestionRecord) {
    if (!confirm(`Delete this question? It will be removed even if a Quiz still references it.`)) return;
    await deleteQuestion(question._id);
    refresh();
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold text-foreground">Questions</h1>

      <ScopeSelector value={scope} onChange={setScope} lessonOptional />

      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-muted-foreground">Usage Context</label>
        <select
          className="w-full max-w-xs rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          value={usageContext}
          onChange={(e) => setUsageContext(e.target.value as UsageContext)}
        >
          {USAGE_CONTEXTS.map((ctx) => (
            <option key={ctx} value={ctx}>
              {ctx}
            </option>
          ))}
        </select>
        {usageContext !== "chapterAssessment" && !scope.lessonId && (
          <p className="text-xs text-muted-foreground">
            Select a lesson above — practice/partQuiz questions belong to a lesson.
          </p>
        )}
      </div>

      {error && <p className="text-sm text-error">{error}</p>}

      {scope.chapterId && (
        <>
          <div className="flex justify-end">
            {!showForm && !editing && (
              <button
                type="button"
                disabled={!canCreate}
                onClick={() => setShowForm(true)}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:brightness-110 disabled:opacity-50"
              >
                + New Question
              </button>
            )}
          </div>

          {showForm && scope.subjectId && (
            <QuestionForm
              subjectId={scope.subjectId}
              chapterId={scope.chapterId}
              lessonId={effectiveLessonId}
              subjectSchemaGroup={schemaType}
              usageContext={usageContext}
              onSubmit={handleCreate}
              onCancel={() => setShowForm(false)}
            />
          )}
          {editing && scope.subjectId && (
            <QuestionForm
              subjectId={scope.subjectId}
              chapterId={scope.chapterId}
              lessonId={effectiveLessonId}
              subjectSchemaGroup={schemaType}
              usageContext={usageContext}
              initial={editing}
              onSubmit={handleUpdate}
              onCancel={() => setEditing(null)}
            />
          )}

          {loading ? (
            <p className="text-sm text-muted-foreground">Loading...</p>
          ) : (
            <AdminTable
              rows={questions}
              rowKey={(q) => q._id}
              onEdit={(q) => {
                setShowForm(false);
                setEditing(q);
              }}
              onDelete={handleDelete}
              columns={[
                { header: "Topic", render: (q) => q.topic },
                {
                  header: "Question",
                  render: (q) => (
                    <span className="line-clamp-2 max-w-md">{q.questionText}</span>
                  ),
                },
                { header: "Correct", render: (q) => q.correctOptionId },
                { header: "Marks", render: (q) => `${q.marks.correct} / ${q.marks.incorrect}` },
              ]}
            />
          )}
        </>
      )}
    </div>
  );
}
