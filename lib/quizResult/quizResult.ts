import { apiFetch, ApiError } from "@/lib/api/client";
import type { ChapterRecord } from "@/types/dashboard";
import type {
  QuestionReviewRecord,
  QuizAttemptRecord,
  QuizResultPageData,
  ReviewQuestion,
} from "@/types/quizResult";

const QUIZ_TYPE_LABEL: Record<"partQuiz" | "chapterAssessment", string> = {
  partQuiz: "Part Quiz",
  chapterAssessment: "Chapter Assessment",
};

// attempt.answers only contains questions the student actually answered
// (the submit endpoint skips unanswered ones entirely) — review is built
// only from what's genuinely there; the "Unanswered" count already
// communicates the rest, rather than reconstructing placeholder entries.
export async function fetchQuizResultData(
  subjectId: string,
  chapterId: string,
  quizId: string,
  attemptId: string
): Promise<QuizResultPageData> {
  const attempt = await apiFetch<QuizAttemptRecord>(`/api/quiz-attempts/${attemptId}`);

  // Cross-reference the URL's hierarchy against the attempt's own real
  // references, same consistency check every nested route in this app applies.
  if (!attempt.quiz || attempt.quiz.id !== quizId || attempt.quiz.chapterId !== chapterId) {
    throw new ApiError("Quiz result not found", 404);
  }

  const [{ chapter }, questionDocs] = await Promise.all([
    apiFetch<{ chapter: ChapterRecord }>(`/api/chapters/${chapterId}`),
    Promise.all(
      attempt.answers.map((answer) =>
        apiFetch<{ question: QuestionReviewRecord }>(`/api/questions/${answer.questionId}`)
      )
    ),
  ]);

  if (chapter.subjectId !== subjectId) {
    throw new ApiError("Quiz result not found", 404);
  }

  const questionById = new Map(questionDocs.map(({ question }) => [question._id, question]));

  const review: ReviewQuestion[] = attempt.answers.map((answer) => {
    const question = questionById.get(answer.questionId);
    return {
      id: answer.questionId,
      questionText: question?.questionText ?? "Question unavailable",
      options: question?.options ?? [],
      correctOptionId: question?.correctOptionId ?? "",
      selectedOptionId: answer.selectedOptionId,
      isCorrect: answer.isCorrect,
      correctReason: question?.explanation.correctReason,
      wrongReasons: question?.explanation.wrongReasons,
      correctAnswerText: question?.explanation.correctAnswerText,
      stepByStepExplanation: question?.explanation.stepByStepExplanation,
    };
  });

  return {
    subjectId,
    chapterId,
    quizId,
    lessonId: attempt.quiz.lessonId,
    chapterTitle: chapter.title,
    quizTypeLabel: QUIZ_TYPE_LABEL[attempt.quiz.quizType],
    attemptId: attempt.attemptId,
    score: attempt.score,
    totalMarks: attempt.totalMarks,
    passed: attempt.passed,
    correctAnswers: attempt.correctAnswers,
    wrongAnswers: attempt.wrongAnswers,
    unanswered: attempt.unanswered,
    percentage: attempt.percentage,
    weakTopics: attempt.weakTopics,
    attemptedAt: attempt.attemptedAt,
    review,
  };
}
