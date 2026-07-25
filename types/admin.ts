/**
 * Types for the /anjali internal admin panel. Field names mirror the
 * Mongoose models (models/*.ts) exactly — no fields are invented here that
 * don't exist on the real schema (e.g. no Lesson "title", no Question
 * "difficulty").
 */

export type SchemaType = "TYPE_1_TECHNICAL_LANGUAGE" | "TYPE_2_MATH_LR";
export type AccessTier = "free" | "premium";
export type UsageContext = "practice" | "partQuiz" | "chapterAssessment";
export type ExplanationType = "option-feedback" | "step-by-step";
export type QuizType = "partQuiz" | "chapterAssessment";

export interface SubjectRecord {
  _id: string;
  examCode: string;
  subjectCode: string;
  name: string;
  schemaType: SchemaType;
  order: number;
}

export interface ChapterRecord {
  _id: string;
  subjectId: string;
  title: string;
  order: number;
  totalParts: number;
}

export interface LessonExample {
  title: string;
  body: string;
}

export interface LessonRecord {
  _id: string;
  chapterId: string;
  levelNumber: string;
  accessTier: AccessTier;
  content: {
    studyContent: string;
    theoryNotes: string;
    examples: LessonExample[];
  };
  practiceQuestionIds: string[];
  quizId: string | null;
}

export interface QuestionOption {
  id: "A" | "B" | "C" | "D";
  text: string;
}

export interface QuestionRecord {
  _id: string;
  subjectId: string;
  chapterId: string;
  lessonId: string | null;
  usageContext: UsageContext;
  explanationType: ExplanationType;
  subjectSchemaGroup: SchemaType;
  topic: string;
  tags: string[];
  accessTier: AccessTier;
  questionText: string;
  options: QuestionOption[];
  correctOptionId: "A" | "B" | "C" | "D";
  marks: { correct: number; incorrect: number };
  explanation: {
    type: ExplanationType;
    correctReason?: string;
    wrongReasons?: Record<string, string>;
    correctAnswerText?: string;
    stepByStepExplanation?: string;
  };
  subjectMeta?: {
    codeSnippet?: { language: string; code: string; expectedOutput?: string | null };
  };
}

export interface QuizRecord {
  _id: string;
  chapterId: string;
  lessonId: string | null;
  quizType: QuizType;
  totalQuestions: number;
  totalMarks: number | null;
  durationMinutes: number | null;
  marksScheme: { correct: number; incorrect: number };
  questionIds: string[];
  unlockRule: "previousQuizPassed" | "allLessonsAndQuizzesComplete";
}
