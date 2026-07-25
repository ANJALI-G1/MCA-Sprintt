import { apiFetch } from "@/lib/api/client";
import type { QuestionRecord, UsageContext } from "@/types/admin";

export type QuestionInput = Omit<QuestionRecord, "_id">;

export interface QuestionFilters {
  chapterId?: string;
  lessonId?: string;
  usageContext?: UsageContext;
}

export function listQuestions(filters: QuestionFilters = {}): Promise<{ questions: QuestionRecord[] }> {
  const params = new URLSearchParams();
  if (filters.chapterId) params.set("chapterId", filters.chapterId);
  if (filters.lessonId) params.set("lessonId", filters.lessonId);
  if (filters.usageContext) params.set("usageContext", filters.usageContext);
  const query = params.toString();
  return apiFetch(`/api/questions${query ? `?${query}` : ""}`);
}

export function createQuestion(data: QuestionInput): Promise<{ question: QuestionRecord }> {
  // POST /api/questions' Zod schema types lessonId as z.string().optional() —
  // it accepts the field being absent, but not being explicitly null (unlike
  // the PATCH schema, and unlike Quiz's create schema). Chapter-assessment
  // questions have no lesson, so omit the key entirely rather than send null.
  const { lessonId, ...rest } = data;
  const body = lessonId ? { ...rest, lessonId } : rest;
  return apiFetch("/api/questions", { method: "POST", body });
}

export function updateQuestion(
  id: string,
  data: Partial<QuestionInput>
): Promise<{ question: QuestionRecord }> {
  return apiFetch(`/api/questions/${id}`, { method: "PATCH", body: data });
}

export function deleteQuestion(id: string): Promise<{ question: QuestionRecord }> {
  return apiFetch(`/api/questions/${id}`, { method: "DELETE" });
}
