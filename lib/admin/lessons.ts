import { apiFetch } from "@/lib/api/client";
import type { LessonRecord } from "@/types/admin";

export type LessonInput = Omit<LessonRecord, "_id" | "practiceQuestionIds" | "quizId">;

export function listLessons(chapterId?: string): Promise<{ lessons: LessonRecord[] }> {
  const query = chapterId ? `?chapterId=${chapterId}` : "";
  return apiFetch(`/api/lessons${query}`);
}

export function createLesson(data: LessonInput): Promise<{ lesson: LessonRecord }> {
  return apiFetch("/api/lessons", { method: "POST", body: data });
}

export function updateLesson(
  id: string,
  data: Partial<LessonInput>
): Promise<{ lesson: LessonRecord }> {
  return apiFetch(`/api/lessons/${id}`, { method: "PATCH", body: data });
}

export function deleteLesson(id: string): Promise<{ lesson: LessonRecord }> {
  return apiFetch(`/api/lessons/${id}`, { method: "DELETE" });
}
