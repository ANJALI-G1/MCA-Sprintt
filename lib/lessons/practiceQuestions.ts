import { apiFetch } from "@/lib/api/client";
import type { PracticeQuestionRecord } from "@/types/practiceQuestion";

interface RawQuestion {
  _id: string;
  questionText: string;
  options: { id: "A" | "B" | "C" | "D"; text: string }[];
  correctOptionId: "A" | "B" | "C" | "D";
  explanation: PracticeQuestionRecord["explanation"];
  subjectMeta?: { codeSnippet?: { language: string; code: string; expectedOutput?: string | null } };
}

// One direct filtered call — GET /api/questions already supports
// lessonId + usageContext filtering, so there's no need to loop over
// Lesson.practiceQuestionIds individually (unlike the quiz-taking flow,
// which fetches by an arbitrary ID list from Quiz.questionIds instead).
export async function fetchPracticeQuestions(lessonId: string): Promise<PracticeQuestionRecord[]> {
  const { questions } = await apiFetch<{ questions: RawQuestion[] }>(
    `/api/questions?lessonId=${lessonId}&usageContext=practice`
  );

  return questions.map((q) => ({
    _id: q._id,
    questionText: q.questionText,
    options: q.options,
    correctOptionId: q.correctOptionId,
    explanation: q.explanation,
    codeSnippet: q.subjectMeta?.codeSnippet,
  }));
}
