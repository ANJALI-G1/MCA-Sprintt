/**
 * Authoring-time types for content-import files under content/chapters/.
 * Mirrors the real Question/Lesson/Quiz Mongoose schemas (models/*.ts) —
 * fields that the import script derives automatically (subjectSchemaGroup,
 * explanationType, usageContext, unlockRule, quizType) are deliberately
 * left out here so a content author never has to duplicate them by hand.
 */

export interface QuestionInput {
  topic: string;
  tags?: string[];
  questionText: string;
  options: { A: string; B: string; C: string; D: string };
  correctOptionId: "A" | "B" | "C" | "D";
  /** Defaults to { correct: 1, incorrect: -0.25 } if omitted. */
  marks?: { correct: number; incorrect: number };
  explanation: OptionFeedbackExplanation | StepByStepExplanation;
  /** C/C++ subject metadata. */
  codeSnippet?: { language: string; code: string; expectedOutput?: string };
  /** Mathematics subject metadata. */
  mathMeta?: { formulaUsed?: string };
  /** Logical Reasoning subject metadata. */
  lrMeta?: { lrType?: string };
  /** English subject metadata (free-form). */
  vocabularyMeta?: Record<string, unknown>;
  accessTier?: "free" | "premium";
}

export interface OptionFeedbackExplanation {
  correctReason: string;
  wrongReasons: Record<string, string>;
}

export interface StepByStepExplanation {
  correctAnswerText: string;
  stepByStepExplanation: string;
}

export interface LevelInput {
  /** e.g. "L1". Auto-derived as `L${index + 1}` (1-based position in `levels`) if omitted. */
  levelNumber?: string;
  accessTier?: "free" | "premium";
  studyContent: string;
  theoryNotes: string;
  examples?: { title: string; body: string }[];
  /** Becomes usageContext "practice" questions, attached to this level's lesson. */
  practiceQuestions: QuestionInput[];
  /** Becomes this level's part quiz (usageContext "partQuiz"). Must be non-empty. */
  quizQuestions: QuestionInput[];
  quiz?: {
    /** Defaults to { correct: 1, incorrect: -0.25 } if omitted. */
    marksScheme?: { correct: number; incorrect: number };
    durationMinutes?: number | null;
  };
}

export interface ChapterContent {
  /** Must already exist in the `subjects` collection — the script stops if it doesn't. */
  subjectCode: string;
  chapter: {
    title: string;
    order: number;
  };
  /** Any number of levels, in order — L1, L2, ... L6, L7, ... with no code changes needed. */
  levels: LevelInput[];
  /** Optional: the chapter-wide assessment (usageContext "chapterAssessment"). */
  chapterAssessment?: {
    questions: QuestionInput[];
    marksScheme?: { correct: number; incorrect: number };
    durationMinutes?: number | null;
  };
}
