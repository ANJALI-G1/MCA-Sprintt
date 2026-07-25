import { apiFetch, ApiError } from "@/lib/api/client";
import type { ChapterRecord, SubjectRecord } from "@/types/dashboard";
import type {
  LessonPageData,
  LessonQuizPreview,
  LessonRecord,
  LessonSibling,
} from "@/types/lesson";

// The Lesson model has no title field — its only real identity is
// levelNumber ("L1".."L5"). This renders that as student-friendly copy
// ("Lesson 1") instead of exposing the raw internal identifier.
export function formatLessonLabel(levelNumber: string): string {
  const number = levelNumber.replace(/^L/, "");
  return `Lesson ${number}`;
}

// Uses exactly the order the backend already returns (sorted by
// levelNumber) — no independent ordering logic, and never looks outside
// the given sibling list (i.e. never crosses into another chapter).
export function findSiblingLessons(
  siblings: LessonRecord[],
  currentLessonId: string
): { previousLesson: LessonSibling | null; nextLesson: LessonSibling | null } {
  const index = siblings.findIndex((sibling) => sibling._id === currentLessonId);
  if (index === -1) {
    return { previousLesson: null, nextLesson: null };
  }

  const previous = index > 0 ? siblings[index - 1] : null;
  const next = index < siblings.length - 1 ? siblings[index + 1] : null;

  return {
    previousLesson: previous ? { id: previous._id, levelNumber: previous.levelNumber } : null,
    nextLesson: next ? { id: next._id, levelNumber: next.levelNumber } : null,
  };
}

export async function fetchLessonData(
  subjectId: string,
  chapterId: string,
  lessonId: string
): Promise<LessonPageData> {
  const [lessonData, chapterData, subjectData, siblingsData] = await Promise.all([
    apiFetch<{ lesson: LessonRecord }>(`/api/lessons/${lessonId}`),
    apiFetch<{ chapter: ChapterRecord }>(`/api/chapters/${chapterId}`),
    apiFetch<{ subject: SubjectRecord }>(`/api/subjects/${subjectId}`),
    apiFetch<{ lessons: LessonRecord[] }>(`/api/lessons?chapterId=${chapterId}`),
  ]);

  const { lesson } = lessonData;
  const { chapter } = chapterData;
  const { subject } = subjectData;

  // The URL represents the student's learning journey, not a raw DB lookup
  // path — confirm the pieces genuinely belong together (guards against a
  // stale or hand-edited link) rather than trusting the segments blindly.
  if (lesson.chapterId !== chapterId || chapter.subjectId !== subjectId) {
    throw new ApiError("Lesson not found", 404);
  }

  const { previousLesson, nextLesson } = findSiblingLessons(siblingsData.lessons, lessonId);

  // The lesson's quiz preview (question count/time) is shown on the lesson
  // page itself so the quiz naturally leads on from the content — fetched
  // via the same public GET /api/quizzes/[id] the Quiz Experience already
  // uses, no new endpoint.
  let quiz: LessonQuizPreview | null = null;
  if (lesson.quizId) {
    const { quiz: quizRecord } = await apiFetch<{
      quiz: {
        _id: string;
        quizType: "partQuiz" | "chapterAssessment";
        totalQuestions: number;
        durationMinutes: number | null;
      };
    }>(`/api/quizzes/${lesson.quizId}`);
    quiz = {
      id: quizRecord._id,
      quizType: quizRecord.quizType,
      totalQuestions: quizRecord.totalQuestions,
      durationMinutes: quizRecord.durationMinutes,
    };
  }

  return {
    subject: { id: subject._id, name: subject.name, subjectCode: subject.subjectCode },
    chapter: { id: chapter._id, title: chapter.title },
    lesson: {
      id: lesson._id,
      levelNumber: lesson.levelNumber,
      content: lesson.content,
      quizId: lesson.quizId,
      quiz,
    },
    previousLesson,
    nextLesson,
  };
}
