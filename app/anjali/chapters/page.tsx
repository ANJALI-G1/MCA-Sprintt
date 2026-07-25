"use client";

import { useEffect, useState } from "react";
import { AdminTable } from "@/components/admin/AdminTable";
import { ChapterForm } from "@/components/admin/ChapterForm";
import { EMPTY_SCOPE, ScopeSelector, type ScopeValue } from "@/components/admin/ScopeSelector";
import {
  createChapter,
  deleteChapter,
  listChapters,
  updateChapter,
  type ChapterInput,
} from "@/lib/admin/chapters";
import type { ChapterRecord } from "@/types/admin";

export default function ChaptersPage() {
  const [scope, setScope] = useState<ScopeValue>(EMPTY_SCOPE);
  const [chapters, setChapters] = useState<ChapterRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState<ChapterRecord | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function refresh() {
    if (!scope.subjectId) {
      setChapters([]);
      return;
    }
    setLoading(true);
    listChapters(scope.subjectId)
      .then((res) => setChapters(res.chapters))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load chapters"))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    Promise.resolve().then(refresh);
  }, [scope.subjectId]);

  async function handleCreate(data: ChapterInput) {
    await createChapter(data);
    setShowForm(false);
    refresh();
  }

  async function handleUpdate(data: ChapterInput) {
    if (!editing) return;
    await updateChapter(editing._id, data);
    setEditing(null);
    refresh();
  }

  async function handleDelete(chapter: ChapterRecord) {
    if (!confirm(`Delete chapter "${chapter.title}"? Its lessons/questions/quizzes are not cascade-deleted.`)) {
      return;
    }
    await deleteChapter(chapter._id);
    refresh();
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold text-foreground">Chapters</h1>

      <ScopeSelector value={scope} onChange={setScope} showLesson={false} />

      {error && <p className="text-sm text-error">{error}</p>}

      {scope.subjectId && (
        <>
          <div className="flex justify-end">
            {!showForm && !editing && (
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:brightness-110"
              >
                + New Chapter
              </button>
            )}
          </div>

          {showForm && (
            <ChapterForm subjectId={scope.subjectId} onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
          )}
          {editing && (
            <ChapterForm
              subjectId={scope.subjectId}
              initial={editing}
              onSubmit={handleUpdate}
              onCancel={() => setEditing(null)}
            />
          )}

          {loading ? (
            <p className="text-sm text-muted-foreground">Loading...</p>
          ) : (
            <AdminTable
              rows={chapters}
              rowKey={(c) => c._id}
              onEdit={(c) => {
                setShowForm(false);
                setEditing(c);
              }}
              onDelete={handleDelete}
              columns={[
                { header: "Order", render: (c) => c.order },
                { header: "Title", render: (c) => c.title },
                { header: "Total Parts", render: (c) => c.totalParts },
              ]}
            />
          )}
        </>
      )}
    </div>
  );
}
