import { apiFetch } from "@/lib/api/client";
import type { ChapterRecord } from "@/types/admin";

export type ChapterInput = Omit<ChapterRecord, "_id">;

export function listChapters(subjectId?: string): Promise<{ chapters: ChapterRecord[] }> {
  const query = subjectId ? `?subjectId=${subjectId}` : "";
  return apiFetch(`/api/chapters${query}`);
}

export function createChapter(data: ChapterInput): Promise<{ chapter: ChapterRecord }> {
  return apiFetch("/api/chapters", { method: "POST", body: data });
}

export function updateChapter(
  id: string,
  data: Partial<ChapterInput>
): Promise<{ chapter: ChapterRecord }> {
  return apiFetch(`/api/chapters/${id}`, { method: "PATCH", body: data });
}

export function deleteChapter(id: string): Promise<{ chapter: ChapterRecord }> {
  return apiFetch(`/api/chapters/${id}`, { method: "DELETE" });
}
