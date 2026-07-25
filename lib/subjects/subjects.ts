import { apiFetch } from "@/lib/api/client";
import { deriveSubjectOverview, fetchGuestSafeProgress } from "@/lib/dashboard/dashboard";
import type { ChapterRecord, SubjectOverviewItem, SubjectRecord } from "@/types/dashboard";

export interface SubjectsData {
  subjects: SubjectOverviewItem[];
  currentSubjectId: string | null;
  totalSubjects: number;
  completedSubjects: number;
}

export type SubjectSortMode = "recommended" | "alphabetical";

// Leaner than the dashboard's fetchDashboardData() — this page never needs
// quiz-attempt history, so it isn't fetched here. This page is public
// (guests can browse subjects), so progress is fetched via the guest-safe
// helper rather than assuming an authenticated session.
export async function fetchSubjectsData(): Promise<SubjectsData> {
  const [subjectsData, chaptersData, progress] = await Promise.all([
    apiFetch<{ subjects: SubjectRecord[] }>("/api/subjects"),
    apiFetch<{ chapters: ChapterRecord[] }>("/api/chapters"),
    fetchGuestSafeProgress(),
  ]);

  return {
    subjects: deriveSubjectOverview(subjectsData.subjects, chaptersData.chapters),
    currentSubjectId: progress.currentSubject?.id ?? null,
    totalSubjects: progress.totalSubjects,
    completedSubjects: progress.completedSubjects,
  };
}

export function filterSubjectsBySearch(
  subjects: SubjectOverviewItem[],
  query: string
): SubjectOverviewItem[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return subjects;

  return subjects.filter(
    (subject) =>
      subject.name.toLowerCase().includes(trimmed) ||
      subject.subjectCode.toLowerCase().includes(trimmed)
  );
}

// "recommended": the backend's existing order is left untouched — the only
// change is moving the backend-identified current subject (if any) to the
// front. No completion or ranking logic is computed here.
export function sortSubjects(
  subjects: SubjectOverviewItem[],
  mode: SubjectSortMode,
  currentSubjectId: string | null
): SubjectOverviewItem[] {
  if (mode === "alphabetical") {
    return [...subjects].sort((a, b) => a.name.localeCompare(b.name));
  }

  if (!currentSubjectId) return subjects;

  const index = subjects.findIndex((subject) => subject.id === currentSubjectId);
  if (index <= 0) return subjects;

  const reordered = [...subjects];
  const [current] = reordered.splice(index, 1);
  reordered.unshift(current);
  return reordered;
}
