/**
 * Runtime validation for content-import files. Re-expresses the same rules
 * already enforced by app/api/{questions,lessons,quizzes}/route.ts (exactly
 * 4 options A-D, correctOptionId must be one of them, marks polarity, etc.)
 * — those route files don't export their Zod schemas, so this mirrors the
 * rules rather than importing them, to avoid touching unrelated route files.
 */
import { z } from "zod";

const optionsSchema = z.object({
  A: z.string().min(1, "option A text is required"),
  B: z.string().min(1, "option B text is required"),
  C: z.string().min(1, "option C text is required"),
  D: z.string().min(1, "option D text is required"),
});

const marksSchema = z.object({
  correct: z.number().min(0, "marks.correct must be >= 0"),
  incorrect: z.number().max(0, "marks.incorrect must be <= 0"),
});

const explanationSchema = z.union([
  z.object({
    correctReason: z.string().min(1, "explanation.correctReason is required"),
    wrongReasons: z.record(z.string(), z.string()),
  }),
  z.object({
    correctAnswerText: z.string().min(1, "explanation.correctAnswerText is required"),
    stepByStepExplanation: z.string().min(1, "explanation.stepByStepExplanation is required"),
  }),
]);

export const questionInputSchema = z
  .object({
    topic: z.string().min(1, "topic is required"),
    tags: z.array(z.string()).optional(),
    questionText: z.string().min(1, "questionText is required"),
    options: optionsSchema,
    correctOptionId: z.enum(["A", "B", "C", "D"]),
    marks: marksSchema.optional(),
    explanation: explanationSchema,
    codeSnippet: z
      .object({
        language: z.string(),
        code: z.string(),
        expectedOutput: z.string().optional(),
      })
      .optional(),
    mathMeta: z.object({ formulaUsed: z.string().optional() }).optional(),
    lrMeta: z.object({ lrType: z.string().optional() }).optional(),
    vocabularyMeta: z.record(z.string(), z.unknown()).optional(),
    accessTier: z.enum(["free", "premium"]).optional(),
  })
  .refine((q) => q.options[q.correctOptionId].length > 0, {
    message: "correctOptionId must reference a non-empty option",
    path: ["correctOptionId"],
  });

const quizOverridesSchema = z.object({
  marksScheme: marksSchema.optional(),
  durationMinutes: z.number().positive().nullable().optional(),
});

const levelInputSchema = z.object({
  levelNumber: z
    .string()
    .regex(/^L[1-9]\d*$/, "levelNumber must look like L1, L2, L6, ...")
    .optional(),
  accessTier: z.enum(["free", "premium"]).optional(),
  studyContent: z.string().min(1, "studyContent is required"),
  theoryNotes: z.string().min(1, "theoryNotes is required"),
  examples: z
    .array(
      z.object({
        title: z.string().min(1, "example title is required"),
        body: z.string().min(1, "example body is required"),
      })
    )
    .optional(),
  practiceQuestions: z.array(questionInputSchema),
  quizQuestions: z
    .array(questionInputSchema)
    .min(1, "each level's quizQuestions must contain at least one question"),
  quiz: quizOverridesSchema.optional(),
});

export const chapterContentSchema = z.object({
  subjectCode: z.string().min(1, "subjectCode is required"),
  chapter: z.object({
    title: z.string().min(1, "chapter.title is required"),
    order: z.number().int("chapter.order must be an integer"),
  }),
  levels: z.array(levelInputSchema).min(1, "levels must contain at least one level"),
  chapterAssessment: z
    .object({
      questions: z
        .array(questionInputSchema)
        .min(1, "chapterAssessment.questions must contain at least one question"),
      marksScheme: marksSchema.optional(),
      durationMinutes: z.number().positive().nullable().optional(),
    })
    .optional(),
});
