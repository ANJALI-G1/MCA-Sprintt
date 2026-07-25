import { apiFetch, ApiError } from "@/lib/api/client";
import type { ChapterRecord } from "@/types/dashboard";
import type {
  QuestionRecord,
  QuizPageData,
  QuizQuestion,
  QuizRecord,
  QuizSubmissionResult,
} from "@/types/quiz";

export interface SubmitAnswer {
  questionId: string;
  selectedOptionId: string;
}

export async function fetchQuizData(
  subjectId: string,
  chapterId: string,
  quizId: string
): Promise<QuizPageData> {
  // Fetched alone first so a bad/missing quizId fails fast with a specific
  // message before any question fetches fire.
  const { quiz } = await apiFetch<{ quiz: QuizRecord }>(`/api/quizzes/${quizId}`);

  // The URL represents the learning journey, not a raw DB lookup path —
  // confirm the quiz genuinely belongs to this chapter, same consistency
  // check Lesson Viewer applies to its own URL segments.
  if (quiz.chapterId !== chapterId) {
    throw new ApiError("Quiz not found", 404);
  }

  if (quiz.questionIds.length === 0) {
    throw new ApiError("This quiz has no questions available yet.", 404);
  }

  // No batch-by-id or populated-questions endpoint exists (verified against
  // the real API routes) — fetching each question individually, in parallel,
  // is what preserves quiz.questionIds' authored order exactly, rather than
  // trusting a filtered list's incidental sort order.
  const [{ chapter }, questionDocs] = await Promise.all([
    apiFetch<{ chapter: ChapterRecord }>(`/api/chapters/${chapterId}`),
    Promise.all(
      quiz.questionIds.map((questionId) =>
        apiFetch<{ question: QuestionRecord }>(`/api/questions/${questionId}`)
      )
    ),
  ]);

  const questions: QuizQuestion[] = questionDocs.map(({ question }) => ({
    id: question._id,
    questionText: question.questionText,
    options: question.options,
  }));

  return {
    subjectId,
    chapterTitle: chapter.title,
    quiz: {
      id: quiz._id,
      chapterId: quiz.chapterId,
      quizType: quiz.quizType,
      totalQuestions: quiz.totalQuestions,
      totalMarks: quiz.totalMarks,
      durationMinutes: quiz.durationMinutes,
    },
    questions,
  };
}

export async function submitQuizAttempt(
  quizId: string,
  answers: SubmitAnswer[]
): Promise<QuizSubmissionResult> {
  return apiFetch<QuizSubmissionResult>("/api/quiz-attempts/submit", {
    method: "POST",
    body: { quizId, answers },
  });
}
