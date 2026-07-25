"use client";

import { useEffect, useState } from "react";
import { AdminTable } from "@/components/admin/AdminTable";
import { SubjectForm } from "@/components/admin/SubjectForm";
import {
  createSubject,
  deleteSubject,
  listSubjects,
  updateSubject,
  type SubjectInput,
} from "@/lib/admin/subjects";
import type { SubjectRecord } from "@/types/admin";

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<SubjectRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<SubjectRecord | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function refresh() {
    setLoading(true);
    listSubjects()
      .then((res) => setSubjects(res.subjects))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load subjects"))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    Promise.resolve().then(refresh);
  }, []);

  async function handleCreate(data: SubjectInput) {
    await createSubject(data);
    setShowForm(false);
    refresh();
  }

  async function handleUpdate(data: SubjectInput) {
    if (!editing) return;
    await updateSubject(editing._id, data);
    setEditing(null);
    refresh();
  }

  async function handleDelete(subject: SubjectRecord) {
    if (!confirm(`Delete subject "${subject.name}"? Its chapters/lessons/questions are not cascade-deleted.`)) {
      return;
    }
    await deleteSubject(subject._id);
    refresh();
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-foreground">Subjects</h1>
        {!showForm && !editing && (
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:brightness-110"
          >
            + New Subject
          </button>
        )}
      </div>

      {error && <p className="text-sm text-error">{error}</p>}

      {showForm && (
        <SubjectForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
      )}
      {editing && (
        <SubjectForm initial={editing} onSubmit={handleUpdate} onCancel={() => setEditing(null)} />
      )}

      {loading ? (
        <p className="text-sm text-muted-foreground">Loading...</p>
      ) : (
        <AdminTable
          rows={subjects}
          rowKey={(s) => s._id}
          onEdit={(s) => {
            setShowForm(false);
            setEditing(s);
          }}
          onDelete={handleDelete}
          columns={[
            { header: "Order", render: (s) => s.order },
            { header: "Name", render: (s) => s.name },
            { header: "Subject Code", render: (s) => s.subjectCode },
            { header: "Exam Code", render: (s) => s.examCode },
            { header: "Schema Type", render: (s) => s.schemaType },
          ]}
        />
      )}
    </div>
  );
}
