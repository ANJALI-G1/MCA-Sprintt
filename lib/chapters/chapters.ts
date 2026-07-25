import { apiFetch } from "@/lib/api/client";
import { fetchGuestSafeProgress } from "@/lib/dashboard/dashboard";
import type { ChapterRecord, SubjectRecord } from "@/types/dashboard";
import type { ChapterOverviewItem, ChaptersPageData, LessonRecord } from "@/types/chapter";

// Counts real Lesson documents rather than trusting Chapter.totalParts, which
// represents planned structure (defaults to 5) and can overstate what's
// actually authored — same reasoning Subject Listing applied to chapter counts.
export function deriveChapterOverview(
  chapters: ChapterRecord[],
  lessons: LessonRecord[]
): ChapterOverviewItem[] {
  const lessonCountByChapter = new Map<string, number>();
  const firstLessonIdByChapter = new Map<string, string>();

  for (const lesson of lessons) {
    lessonCountByChapter.set(
      lesson.chapterId,
      (lessonCountByChapter.get(lesson.chapterId) ?? 0) + 1
    );

    // GET /api/lessons sorts by (chapterId, levelNumber) even when unfiltered,
    // so the first lesson encountered per chapterId here is genuinely its
    // lowest levelNumber — never overwritten once set, so later (higher-level)
    // lessons for the same chapter don't replace it.
    if (!firstLessonIdByChapter.has(lesson.chapterId)) {
      firstLessonIdByChapter.set(lesson.chapterId, lesson._id);
    }
  }

  return chapters.map((chapter) => ({
    id: chapter._id,
    title: chapter.title,
    order: chapter.order,
    lessonCount: lessonCountByChapter.get(chapter._id) ?? 0,
    firstLessonId: firstLessonIdByChapter.get(chapter._id) ?? null,
  }));
}

// This page is public (guests can browse chapters), so progress is fetched
// via the guest-safe helper rather than assuming an authenticated session.
export async function fetchChaptersData(subjectId: string): Promise<ChaptersPageData> {
  // Fetched first, alone, so a 400/404 on a bad subjectId fails fast with a
  // specific message before any of the other calls run.
  const { subject } = await apiFetch<{ subject: SubjectRecord }>(`/api/subjects/${subjectId}`);

  const [chaptersData, lessonsData, progress] = await Promise.all([
    apiFetch<{ chapters: ChapterRecord[] }>(`/api/chapters?subjectId=${subjectId}`),
    apiFetch<{ lessons: LessonRecord[] }>("/api/lessons"),
    fetchGuestSafeProgress(),
  ]);

  const chapters = deriveChapterOverview(chaptersData.chapters, lessonsData.lessons);

  // progress.currentChapter only applies within progress.currentSubject's
  // context — showing it here for a different subject would misattribute
  // the backend's "what's next" pointer to the wrong subject.
  const currentChapterId =
    progress.currentSubject?.id === subjectId ? progress.currentChapter?.id ?? null : null;

  return {
    subject: { id: subject._id, name: subject.name, subjectCode: subject.subjectCode },
    chapters,
    currentChapterId,
  };
}
