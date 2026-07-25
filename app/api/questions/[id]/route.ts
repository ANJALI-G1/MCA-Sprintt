import { NextRequest } from "next/server";
import mongoose from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/mongdb";
import Question from "@/models/Question";
import Subject from "@/models/Subject";
import Chapter from "@/models/Chapter";
import Lesson from "@/models/Lesson";
import { getAuthUserId } from "@/lib/auth";
import { successResponse, errorResponse } from "@/utils/apiResponse";

const USAGE_CONTEXTS = ["practice", "partQuiz", "chapterAssessment"] as const;
const EXPLANATION_TYPES = ["option-feedback", "step-by-step"] as const;
const SUBJECT_SCHEMA_GROUPS = [
  "TYPE_1_TECHNICAL_LANGUAGE",
  "TYPE_2_MATH_LR",
] as const;

const optionSchema = z.object({
  id: z.enum(["A", "B", "C", "D"]),
  text: z.string().min(1, "option text is required"),
});

const optionsSchema = z
  .array(optionSchema)
  .length(4, "exactly four options are required")
  .refine((opts) => new Set(opts.map((o) => o.id)).size === opts.length, {
    message: "option ids must be unique",
  });

const marksSchema = z.object({
  correct: z.number().min(0, "marks.correct must be >= 0"),
  incorrect: z.number().max(0, "marks.incorrect must be <= 0"),
});

const mediaSchema = z.object({
  questionImage: z.string().nullable().optional(),
  optionImages: z
    .object({
      A: z.string().nullable().optional(),
      B: z.string().nullable().optional(),
      C: z.string().nullable().optional(),
      D: z.string().nullable().optional(),
    })
    .optional(),
  explanationImages: z.array(z.string()).optional(),
  diagramRef: z.string().nullable().optional(),
});

const explanationSchema = z.object({
  type: z.enum(EXPLANATION_TYPES),
  correctReason: z.string().optional(),
  wrongReasons: z.record(z.string(), z.string()).optional(),
  correctAnswerText: z.string().optional(),
  stepByStepExplanation: z.string().optional(),
});

const subjectMetaSchema = z.object({
  codeSnippet: z
    .object({
      language: z.string(),
      code: z.string(),
      expectedOutput: z.string().nullable().optional(),
    })
    .optional(),
  vocabularyMeta: z.record(z.string(), z.unknown()).optional(),
  mathMeta: z.object({ formulaUsed: z.string().optional() }).optional(),
  lrMeta: z.object({ lrType: z.string().optional() }).optional(),
});

const updateQuestionSchema = z
  .object({
    subjectId: z.string().min(1, "subjectId is required"),
    chapterId: z.string().min(1, "chapterId is required"),
    lessonId: z.string().nullable(),
    usageContext: z.enum(USAGE_CONTEXTS),
    explanationType: z.enum(EXPLANATION_TYPES),
    subjectSchemaGroup: z.enum(SUBJECT_SCHEMA_GROUPS),
    topic: z.string().min(1, "topic is required"),
    tags: z.array(z.string()),
    accessTier: z.enum(["free", "premium"]),
    questionText: z.string().min(1, "questionText is required"),
    media: mediaSchema,
    options: optionsSchema,
    correctOptionId: z.enum(["A", "B", "C", "D"]),
    marks: marksSchema,
    explanation: explanationSchema,
    subjectMeta: subjectMetaSchema,
  })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return errorResponse("Invalid question id", 400);
    }

    await connectDB();

    const question = await Question.findById(id);
    if (!question) {
      return errorResponse("Question not found", 404);
    }

    return successResponse({ question });
  } catch {
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const userId = getAuthUserId(request);
    if (!userId) {
      return errorResponse("Authentication required", 401);
    }

    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return errorResponse("Invalid question id", 400);
    }

    const body = await request.json();
    const parsed = updateQuestionSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0].message, 400);
    }

    await connectDB();

    const currentQuestion = await Question.findById(id);
    if (!currentQuestion) {
      return errorResponse("Question not found", 404);
    }

    const data = parsed.data;

    if (data.subjectId) {
      if (!mongoose.Types.ObjectId.isValid(data.subjectId)) {
        return errorResponse("Invalid subjectId", 400);
      }
      const subject = await Subject.findById(data.subjectId);
      if (!subject) {
        return errorResponse("Subject not found", 404);
      }
    }

    if (data.chapterId) {
      if (!mongoose.Types.ObjectId.isValid(data.chapterId)) {
        return errorResponse("Invalid chapterId", 400);
      }
      const chapter = await Chapter.findById(data.chapterId);
      if (!chapter) {
        return errorResponse("Chapter not found", 404);
      }
    }

    if (data.lessonId) {
      if (!mongoose.Types.ObjectId.isValid(data.lessonId)) {
        return errorResponse("Invalid lessonId", 400);
      }
      const lesson = await Lesson.findById(data.lessonId);
      if (!lesson) {
        return errorResponse("Lesson not found", 404);
      }
    }

    const effectiveOptions = data.options ?? currentQuestion.options;
    const effectiveCorrectOptionId =
      data.correctOptionId ?? currentQuestion.correctOptionId;

    const correctOptionExists = effectiveOptions.some(
      (option: { id: string }) => option.id === effectiveCorrectOptionId
    );
    if (!correctOptionExists) {
      return errorResponse(
        "correctOptionId must match one of the provided options",
        400
      );
    }

    const question = await Question.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });

    if (!question) {
      return errorResponse("Question not found", 404);
    }

    return successResponse({ question });
  } catch {
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const userId = getAuthUserId(request);
    if (!userId) {
      return errorResponse("Authentication required", 401);
    }

    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return errorResponse("Invalid question id", 400);
    }

    await connectDB();

    const question = await Question.findByIdAndDelete(id);
    if (!question) {
      return errorResponse("Question not found", 404);
    }

    return successResponse({ question });
  } catch {
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
