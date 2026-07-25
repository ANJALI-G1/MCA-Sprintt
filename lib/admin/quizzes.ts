import { apiFetch } from "@/lib/api/client";
import type { QuizRecord } from "@/types/admin";

export type QuizInput = Omit<QuizRecord, "_id">;

export function listQuizzes(chapterId?: string): Promise<{ quizzes: QuizRecord[] }> {
  const query = chapterId ? `?chapterId=${chapterId}` : "";
  return apiFetch(`/api/quizzes${query}`);
}

export function createQuiz(data: QuizInput): Promise<{ quiz: QuizRecord }> {
  return apiFetch("/api/quizzes", { method: "POST", body: data });
}

export function deleteQuiz(id: string): Promise<{ quiz: QuizRecord }> {
  return apiFetch(`/api/quizzes/${id}`, { method: "DELETE" });
}
