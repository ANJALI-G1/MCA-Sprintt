import { apiFetch } from "@/lib/api/client";
import type { SubjectRecord } from "@/types/admin";

export type SubjectInput = Omit<SubjectRecord, "_id">;

export function listSubjects(): Promise<{ subjects: SubjectRecord[] }> {
  return apiFetch("/api/subjects");
}

export function createSubject(data: SubjectInput): Promise<{ subject: SubjectRecord }> {
  return apiFetch("/api/subjects", { method: "POST", body: data });
}

export function updateSubject(
  id: string,
  data: Partial<SubjectInput>
): Promise<{ subject: SubjectRecord }> {
  return apiFetch(`/api/subjects/${id}`, { method: "PATCH", body: data });
}

export function deleteSubject(id: string): Promise<{ subject: SubjectRecord }> {
  return apiFetch(`/api/subjects/${id}`, { method: "DELETE" });
}
