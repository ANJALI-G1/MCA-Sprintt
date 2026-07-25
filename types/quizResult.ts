export interface AnswerRecord {
  questionId: string;
  selectedOptionId: string;
  isCorrect: boolean;
}

export interface QuizAttemptRecord {
  attemptId: string;
  answers: AnswerRecord[];
  score: number;
  totalMarks: number;
  passed: boolean;
  correctAnswers: number;
  wrongAnswers: number;
  unanswered: number;
  percentage: number;
  weakTopics: string[];
  attemptedAt: string;
  quiz: {
    id: string;
    chapterId: string;
    lessonId: string | null;
    quizType: "partQuiz" | "chapterAssessment";
    totalQuestions: number;
    totalMarks: number | null;
    durationMinutes: number | null;
  } | null;
}

// Deliberately includes correctOptionId/explanation — unlike the Quiz
// Experience's QuestionRecord, showing the correct answer and reasoning is
// the entire point of a results/review screen.
export interface QuestionReviewRecord {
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
}

export interface ReviewQuestion {
  id: string;
  questionText: string;
  options: { id: "A" | "B" | "C" | "D"; text: string }[];
  correctOptionId: string;
  selectedOptionId: string;
  isCorrect: boolean;
  correctReason?: string;
  wrongReasons?: Record<string, string>;
  correctAnswerText?: string;
  stepByStepExplanation?: string;
}

export interface QuizResultPageData {
  subjectId: string;
  chapterId: string;
  quizId: string;
  lessonId: string | null;
  chapterTitle: string;
  quizTypeLabel: string;
  attemptId: string;
  score: number;
  totalMarks: number;
  passed: boolean;
  correctAnswers: number;
  wrongAnswers: number;
  unanswered: number;
  percentage: number;
  weakTopics: string[];
  attemptedAt: string;
  review: ReviewQuestion[];
}
