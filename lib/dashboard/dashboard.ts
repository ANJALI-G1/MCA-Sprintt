import { apiFetch, ApiError } from "@/lib/api/client";
import type {
  ChapterRecord,
  DashboardData,
  ProgressSummary,
  QuizAttemptSummary,
  RecentActivityItem,
  SubjectOverviewItem,
  SubjectRecord,
} from "@/types/dashboard";

const GUEST_PROGRESS: ProgressSummary = {
  completedSubjects: 0,
  totalSubjects: 0,
  completedChapters: 0,
  totalChapters: 0,
  completedLessons: 0,
  totalLessons: 0,
  completedQuizzes: 0,
  totalQuizzes: 0,
  overallPercentage: 0,
  currentSubject: null,
  currentChapter: null,
  currentLesson: null,
};

// Subjects/Chapters pages are public (guests can browse them), but
// GET /api/progress requires auth. A 401 there just means "guest", not a
// real failure, so it's treated as "no progress yet" rather than an error —
// the Dashboard itself never calls this: it's only ever rendered for an
// authenticated user, so a 401 there would be a genuine problem worth
// surfacing, not a guest state to fall back from.
export async function fetchGuestSafeProgress(): Promise<ProgressSummary> {
  try {
    return await apiFetch<ProgressSummary>("/api/progress");
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return GUEST_PROGRESS;
    }
    throw error;
  }
}

export function getGreeting(date: Date = new Date()): string {
  const hour = date.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

// Chapter counts only — deliberately does NOT derive completion status.
// Completion/percentage logic belongs to the backend (`GET /api/progress`).
export function deriveSubjectOverview(
  subjects: SubjectRecord[],
  chapters: ChapterRecord[]
): SubjectOverviewItem[] {
  const chapterCountBySubject = new Map<string, number>();
  for (const chapter of chapters) {
    chapterCountBySubject.set(
      chapter.subjectId,
      (chapterCountBySubject.get(chapter.subjectId) ?? 0) + 1
    );
  }

  return subjects.map((subject) => ({
    id: subject._id,
    name: subject.name,
    subjectCode: subject.subjectCode,
    chapterCount: chapterCountBySubject.get(subject._id) ?? 0,
  }));
}

// Resolves display names for an already-scored, already-real attempt —
// a lookup/join, not a re-derivation of any completion or scoring rule.
export function deriveRecentActivity(
  attempts: QuizAttemptSummary[],
  chapters: ChapterRecord[],
  subjects: SubjectRecord[],
  limit = 5
): RecentActivityItem[] {
  const chapterById = new Map(chapters.map((chapter) => [chapter._id, chapter]));
  const subjectById = new Map(subjects.map((subject) => [subject._id, subject]));

  return attempts.slice(0, limit).map((attempt) => {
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
      attemptedAt: attempt.attemptedAt,
    };
  });
}

export async function fetchDashboardData(): Promise<DashboardData> {
  const [progress, attemptsData, subjectsData, chaptersData] = await Promise.all([
    apiFetch<ProgressSummary>("/api/progress"),
    apiFetch<{ attempts: QuizAttemptSummary[] }>("/api/quiz-attempts/my"),
    apiFetch<{ subjects: SubjectRecord[] }>("/api/subjects"),
    apiFetch<{ chapters: ChapterRecord[] }>("/api/chapters"),
  ]);

  return {
    progress,
    quizzesAttempted: attemptsData.attempts.length,
    subjectOverview: deriveSubjectOverview(subjectsData.subjects, chaptersData.chapters),
    recentActivity: deriveRecentActivity(
      attemptsData.attempts,
      chaptersData.chapters,
      subjectsData.subjects
    ),
  };
}
