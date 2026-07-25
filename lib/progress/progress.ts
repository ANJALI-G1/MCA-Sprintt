import { apiFetch } from "@/lib/api/client";
import type {
  ChapterRecord,
  ProgressSummary,
  QuizAttemptSummary,
  SubjectRecord,
} from "@/types/dashboard";
import type { AttemptHistoryItem, ProgressPageData } from "@/types/progress";

// Resolves display names for already-scored, already-real attempts — a
// lookup/join, not a re-derivation of any completion or scoring rule. Kept
// separate from dashboard's deriveRecentActivity (rather than modifying it)
// since this returns the full history plus weakTopics, not a capped slice.
export function deriveAttemptHistory(
  attempts: QuizAttemptSummary[],
  chapters: ChapterRecord[],
  subjects: SubjectRecord[]
): AttemptHistoryItem[] {
  const chapterById = new Map(chapters.map((chapter) => [chapter._id, chapter]));
  const subjectById = new Map(subjects.map((subject) => [subject._id, subject]));

  return attempts.map((attempt) => {
    const chapter = chapterById.get(attempt.chapterId);
    const subject = chapter ? subjectById.get(chapter.subjectId) : undefined;

    return {
      id: attempt.attemptId,
      quizType: attempt.quizType,
      chapterTitle: chapter?.title ?? "Unknown chapter",
      subjectName: subject?.name ?? null,
      score: attempt.score,
      totalMarks: attempt.totalMarks,
      percentage: attempt.percentage,
      passed: attempt.passed,
      weakTopics: attempt.weakTopics,
      attemptedAt: attempt.attemptedAt,
    };
  });
}

export async function fetchProgressData(): Promise<ProgressPageData> {
  const [progress, attemptsData, subjectsData, chaptersData] = await Promise.all([
    apiFetch<ProgressSummary>("/api/progress"),
    apiFetch<{ attempts: QuizAttemptSummary[] }>("/api/quiz-attempts/my"),
    apiFetch<{ subjects: SubjectRecord[] }>("/api/subjects"),
    apiFetch<{ chapters: ChapterRecord[] }>("/api/chapters"),
  ]);

  return {
    progress,
    quizzesAttempted: attemptsData.attempts.length,
    attemptHistory: deriveAttemptHistory(
      attemptsData.attempts,
      chaptersData.chapters,
      subjectsData.subjects
    ),
  };
}
