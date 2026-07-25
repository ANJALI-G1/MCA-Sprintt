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

const createQuestionSchema = z
  .object({
    subjectId: z.string().min(1, "subjectId is required"),
    chapterId: z.string().min(1, "chapterId is required"),
    lessonId: z.string().optional(),
    usageContext: z.enum(USAGE_CONTEXTS),
    explanationType: z.enum(EXPLANATION_TYPES),
    subjectSchemaGroup: z.enum(SUBJECT_SCHEMA_GROUPS),
    topic: z.string().min(1, "topic is required"),
    tags: z.array(z.string()).optional(),
    accessTier: z.enum(["free", "premium"]).optional(),
    questionText: z.string().min(1, "questionText is required"),
    media: mediaSchema.optional(),
    options: optionsSchema,
    correctOptionId: z.enum(["A", "B", "C", "D"]),
    marks: marksSchema,
    explanation: explanationSchema,
    subjectMeta: subjectMetaSchema.optional(),
  })
  .refine(
    (data) => data.options.some((o) => o.id === data.correctOptionId),
    {
      message: "correctOptionId must match one of the provided options",
      path: ["correctOptionId"],
    }
  );

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const params = request.nextUrl.searchParams;
    const filter: Record<string, unknown> = {};

    const subjectId = params.get("subjectId");
    if (subjectId) {
      if (!mongoose.Types.ObjectId.isValid(subjectId)) {
        return errorResponse("Invalid subjectId", 400);
      }
      filter.subjectId = subjectId;
    }

    const chapterId = params.get("chapterId");
    if (chapterId) {
      if (!mongoose.Types.ObjectId.isValid(chapterId)) {
        return errorResponse("Invalid chapterId", 400);
      }
      filter.chapterId = chapterId;
    }

    const lessonId = params.get("lessonId");
    if (lessonId) {
      if (!mongoose.Types.ObjectId.isValid(lessonId)) {
        return errorResponse("Invalid lessonId", 400);
      }
      filter.lessonId = lessonId;
    }

    const usageContext = params.get("usageContext");
    if (usageContext) {
      if (!USAGE_CONTEXTS.includes(usageContext as (typeof USAGE_CONTEXTS)[number])) {
        return errorResponse("Invalid usageContext filter", 400);
      }
      filter.usageContext = usageContext;
    }

    const topic = params.get("topic");
    if (topic) {
      filter.topic = topic;
    }

    const tags = params.get("tags");
    if (tags) {
      const tagList = tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      if (tagList.length > 0) {
        filter.tags = { $in: tagList };
      }
    }

    const questions = await Question.find(filter).sort({ createdAt: -1 });

    return successResponse({ questions });
  } catch {
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = getAuthUserId(request);
    if (!userId) {
      return errorResponse("Authentication required", 401);
    }

    const body = await request.json();
    const parsed = createQuestionSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0].message, 400);
    }

    const { subjectId, chapterId, lessonId } = parsed.data;

    if (!mongoose.Types.ObjectId.isValid(subjectId)) {
      return errorResponse("Invalid subjectId", 400);
    }
    if (!mongoose.Types.ObjectId.isValid(chapterId)) {
      return errorResponse("Invalid chapterId", 400);
    }
    if (lessonId && !mongoose.Types.ObjectId.isValid(lessonId)) {
      return errorResponse("Invalid lessonId", 400);
    }

    await connectDB();

    const subject = await Subject.findById(subjectId);
    if (!subject) {
      return errorResponse("Subject not found", 404);
    }

    const chapter = await Chapter.findById(chapterId);
    if (!chapter) {
      return errorResponse("Chapter not found", 404);
    }

    if (lessonId) {
      const lesson = await Lesson.findById(lessonId);
      if (!lesson) {
        return errorResponse("Lesson not found", 404);
      }
    }

    const question = await Question.create(parsed.data);

    return successResponse({ question }, 201);
  } catch {
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
