export interface QuizOption {
  id: "A" | "B" | "C" | "D";
  text: string;
}

// Deliberately omits correctOptionId/explanation even though the real API
// response includes them (GET /api/questions/[id] is public and unredacted)
// — this type structurally prevents this feature from ever reading either.
export interface QuestionRecord {
  _id: string;
  questionText: string;
  options: QuizOption[];
}

export interface QuizRecord {
  _id: string;
  chapterId: string;
  lessonId: string | null;
  quizType: "partQuiz" | "chapterAssessment";
  totalQuestions: number;
  totalMarks: number | null;
  durationMinutes: number | null;
  marksScheme: { correct: number; incorrect: number };
  questionIds: string[];
  unlockRule: "previousQuizPassed" | "allLessonsAndQuizzesComplete";
}

export interface QuizQuestion {
  id: string;
  questionText: string;
  options: QuizOption[];
}

export interface QuizInfo {
  id: string;
  chapterId: string;
  quizType: "partQuiz" | "chapterAssessment";
  totalQuestions: number;
  totalMarks: number | null;
  durationMinutes: number | null;
}

export interface QuizPageData {
  subjectId: string;
  chapterTitle: string;
  quiz: QuizInfo;
  questions: QuizQuestion[];
}

export interface QuizSubmissionResult {
  attemptId: string;
  score: number;
  correctAnswers: number;
  wrongAnswers: number;
  unanswered: number;
  percentage: number;
}
