import { apiFetch, ApiError } from "@/lib/api/client";
import type { ChapterRecord, SubjectRecord } from "@/types/dashboard";
import type { ChapterDetailLesson, ChapterDetailPageData } from "@/types/chapterDetail";

interface RawLesson {
  _id: string;
  levelNumber: "L1" | "L2" | "L3" | "L4" | "L5";
}

interface RawQuiz {
  _id: string;
  quizType: "partQuiz" | "chapterAssessment";
}

// Public page (guests can browse chapters, same as Chapter Listing) — no
// auth-dependent fetch here, matching fetchChaptersData's precedent.
export async function fetchChapterDetailData(
  subjectId: string,
  chapterId: string
): Promise<ChapterDetailPageData> {
  // Fetched first, alone, so a bad subjectId/chapterId fails fast with a
  // specific message before the other calls run — same pattern as
  // fetchLessonData/fetchChaptersData.
  const [{ subject }, { chapter }] = await Promise.all([
    apiFetch<{ subject: SubjectRecord }>(`/api/subjects/${subjectId}`),
    apiFetch<{ chapter: ChapterRecord }>(`/api/chapters/${chapterId}`),
  ]);

  if (chapter.subjectId !== subjectId) {
    throw new ApiError("Chapter not found", 404);
  }

  const [lessonsData, quizzesData] = await Promise.all([
    apiFetch<{ lessons: RawLesson[] }>(`/api/lessons?chapterId=${chapterId}`),
    apiFetch<{ quizzes: RawQuiz[] }>(`/api/quizzes?chapterId=${chapterId}&quizType=chapterAssessment`),
  ]);

  const lessons: ChapterDetailLesson[] = lessonsData.lessons.map((l) => ({
    id: l._id,
    levelNumber: l.levelNumber,
  }));

  // At most one chapterAssessment quiz is expected per chapter (the content
  // pipeline treats it as a singleton), so the first match is sufficient.
  const assessmentQuizId = quizzesData.quizzes[0]?._id ?? null;

  return {
    subjectId,
    subjectName: subject.name,
    chapter: { id: chapter._id, title: chapter.title, order: chapter.order },
    lessons,
    assessmentQuizId,
  };
}
