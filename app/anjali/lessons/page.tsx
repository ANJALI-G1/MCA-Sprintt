"use client";

import { useEffect, useState } from "react";
import { AdminTable } from "@/components/admin/AdminTable";
import { LessonForm } from "@/components/admin/LessonForm";
import { EMPTY_SCOPE, ScopeSelector, type ScopeValue } from "@/components/admin/ScopeSelector";
import {
  createLesson,
  deleteLesson,
  listLessons,
  updateLesson,
  type LessonInput,
} from "@/lib/admin/lessons";
import type { LessonRecord } from "@/types/admin";

export default function LessonsPage() {
  const [scope, setScope] = useState<ScopeValue>(EMPTY_SCOPE);
  const [lessons, setLessons] = useState<LessonRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState<LessonRecord | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function refresh() {
    if (!scope.chapterId) {
      setLessons([]);
      return;
    }
    setLoading(true);
    listLessons(scope.chapterId)
      .then((res) => setLessons(res.lessons))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load lessons"))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    Promise.resolve().then(refresh);
  }, [scope.chapterId]);

  async function handleCreate(data: LessonInput) {
    await createLesson(data);
    setShowForm(false);
    refresh();
  }

  async function handleUpdate(data: LessonInput) {
    if (!editing) return;
    await updateLesson(editing._id, data);
    setEditing(null);
    refresh();
  }

  async function handleDelete(lesson: LessonRecord) {
    if (!confirm(`Delete lesson "${lesson.levelNumber}"? Its questions/quiz are not cascade-deleted.`)) {
      return;
    }
    await deleteLesson(lesson._id);
    refresh();
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold text-foreground">Lessons</h1>

      <ScopeSelector value={scope} onChange={setScope} />

      {error && <p className="text-sm text-error">{error}</p>}

      {scope.chapterId && (
        <>
          <div className="flex justify-end">
            {!showForm && !editing && (
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:brightness-110"
              >
                + New Lesson
              </button>
            )}
          </div>

          {showForm && (
            <LessonForm chapterId={scope.chapterId} onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
          )}
          {editing && (
            <LessonForm
              chapterId={scope.chapterId}
              initial={editing}
              onSubmit={handleUpdate}
              onCancel={() => setEditing(null)}
            />
          )}

          {loading ? (
            <p className="text-sm text-muted-foreground">Loading...</p>
          ) : (
            <AdminTable
              rows={lessons}
              rowKey={(l) => l._id}
              onEdit={(l) => {
                setShowForm(false);
                setEditing(l);
              }}
              onDelete={handleDelete}
              columns={[
                { header: "Level", render: (l) => l.levelNumber },
                { header: "Access Tier", render: (l) => l.accessTier },
                { header: "Practice Qs", render: (l) => l.practiceQuestionIds.length },
                { header: "Quiz Linked?", render: (l) => (l.quizId ? "Yes" : "No") },
              ]}
            />
          )}
        </>
      )}
    </div>
  );
}
