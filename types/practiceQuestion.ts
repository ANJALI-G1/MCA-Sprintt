// Deliberately includes correctOptionId/explanation, unlike quiz-taking's
// QuestionRecord (types/quiz.ts) — practice questions give immediate
// feedback by design, there's no answer to protect.
export interface PracticeQuestionRecord {
  _id: string;
  questionText: string;
  options: { id: "A" | "B" | "C" | "D"; text: string }[];
  correctOptionId: "A" | "B" | "C" | "D";
  explanation: {
    type: "option-feedback" | "step-by-step";
    correctReason?: string;
    wrongReasons?: Record<string, string>;
    correctAnswerText?: string;
    stepByStepExplanation?: string;
  };
  codeSnippet?: { language: string; code: string; expectedOutput?: string | null };
}
