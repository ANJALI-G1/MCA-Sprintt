"use client";

import { useEffect, useState } from "react";
import { AdminTable } from "@/components/admin/AdminTable";
import { QuizForm } from "@/components/admin/QuizForm";
import { EMPTY_SCOPE, ScopeSelector, type ScopeValue } from "@/components/admin/ScopeSelector";
import { createQuiz, deleteQuiz, listQuizzes, type QuizInput } from "@/lib/admin/quizzes";
import type { QuizRecord } from "@/types/admin";

export default function QuizzesPage() {
  const [scope, setScope] = useState<ScopeValue>(EMPTY_SCOPE);
  const [quizzes, setQuizzes] = useState<QuizRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  function refresh() {
    if (!scope.chapterId) {
      setQuizzes([]);
      return;
    }
    setLoading(true);
    listQuizzes(scope.chapterId)
      .then((res) => setQuizzes(res.quizzes))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load quizzes"))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    Promise.resolve().then(refresh);
  }, [scope.chapterId]);

  async function handleCreate(data: QuizInput) {
    await createQuiz(data);
    setShowForm(false);
    setNotice(
      data.quizType === "partQuiz"
        ? "Quiz created — Lesson.quizId was linked automatically."
        : "Chapter Assessment quiz created."
    );
    refresh();
  }

  async function handleDelete(quiz: QuizRecord) {
    if (
      !confirm(
        `Delete this ${quiz.quizType} quiz? Note: this does not clear Lesson.quizId if it points here — re-check the lesson after deleting.`
      )
    ) {
      return;
    }
    await deleteQuiz(quiz._id);
    refresh();
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold text-foreground">Quizzes</h1>

      <ScopeSelector value={scope} onChange={setScope} lessonOptional />

      {error && <p className="text-sm text-error">{error}</p>}
      {notice && <p className="text-sm text-success">{notice}</p>}

      {scope.chapterId && (
        <>
          <div className="flex justify-end">
            {!showForm && (
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:brightness-110"
              >
                + New Quiz
              </button>
            )}
          </div>

          {showForm && (
            <QuizForm
              chapterId={scope.chapterId}
              lessonId={scope.lessonId}
              onSubmit={handleCreate}
              onCancel={() => setShowForm(false)}
            />
          )}

          {loading ? (
            <p className="text-sm text-muted-foreground">Loading...</p>
          ) : (
            <AdminTable
              rows={quizzes}
              rowKey={(q) => q._id}
              onDelete={handleDelete}
              columns={[
                { header: "Type", render: (q) => q.quizType },
                { header: "Lesson", render: (q) => q.lessonId ?? "— (chapter-level)" },
                { header: "Questions", render: (q) => q.questionIds.length },
                { header: "Total Marks", render: (q) => q.totalMarks ?? "—" },
                { header: "Duration (min)", render: (q) => q.durationMinutes ?? "—" },
              ]}
            />
          )}
        </>
      )}
    </div>
  );
}
