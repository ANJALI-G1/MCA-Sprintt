import { NextRequest } from "next/server";
import mongoose from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/mongdb";
import Quiz from "@/models/Quiz";
import Chapter from "@/models/Chapter";
import Lesson from "@/models/Lesson";
import Question from "@/models/Question";
import { getAuthUserId } from "@/lib/auth";
import { successResponse, errorResponse } from "@/utils/apiResponse";

const QUIZ_TYPES = ["partQuiz", "chapterAssessment"] as const;
const UNLOCK_RULES = [
  "previousQuizPassed",
  "allLessonsAndQuizzesComplete",
] as const;

const marksSchemeSchema = z.object({
  correct: z.number().min(0, "marksScheme.correct must be >= 0"),
  incorrect: z.number().max(0, "marksScheme.incorrect must be <= 0"),
});

const createQuizSchema = z
  .object({
    chapterId: z.string().min(1, "chapterId is required"),
    lessonId: z.string().nullable().optional(),
    quizType: z.enum(QUIZ_TYPES),
    totalQuestions: z.number().int().positive("totalQuestions must be > 0"),
    totalMarks: z
      .number()
      .min(0, "totalMarks must be >= 0")
      .nullable()
      .optional(),
    durationMinutes: z
      .number()
      .positive("durationMinutes must be > 0")
      .nullable()
      .optional(),
    marksScheme: marksSchemeSchema,
    questionIds: z
      .array(z.string())
      .min(1, "questionIds must contain at least one question"),
    unlockRule: z.enum(UNLOCK_RULES),
  })
  .refine(
    (data) => new Set(data.questionIds).size === data.questionIds.length,
    { message: "questionIds must be unique", path: ["questionIds"] }
  )
  .refine((data) => (data.quizType === "partQuiz" ? !!data.lessonId : true), {
    message: "lessonId is required when quizType is partQuiz",
    path: ["lessonId"],
  })
  .refine(
    (data) => (data.quizType === "chapterAssessment" ? !data.lessonId : true),
    {
      message: "lessonId must be null when quizType is chapterAssessment",
      path: ["lessonId"],
    }
  );

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const params = request.nextUrl.searchParams;
    const filter: Record<string, unknown> = {};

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

    const quizType = params.get("quizType");
    if (quizType) {
      if (!QUIZ_TYPES.includes(quizType as (typeof QUIZ_TYPES)[number])) {
        return errorResponse("Invalid quizType filter", 400);
      }
      filter.quizType = quizType;
    }

    const quizzes = await Quiz.find(filter).sort({ createdAt: -1 });

    return successResponse({ quizzes });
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
    const parsed = createQuizSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0].message, 400);
    }

    const { chapterId, lessonId, questionIds, quizType } = parsed.data;

    if (!mongoose.Types.ObjectId.isValid(chapterId)) {
      return errorResponse("Invalid chapterId", 400);
    }
    if (lessonId && !mongoose.Types.ObjectId.isValid(lessonId)) {
      return errorResponse("Invalid lessonId", 400);
    }
    for (const questionId of questionIds) {
      if (!mongoose.Types.ObjectId.isValid(questionId)) {
        return errorResponse("Invalid questionId in questionIds", 400);
      }
    }

    await connectDB();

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

    const questions = await Question.find({ _id: { $in: questionIds } });
    if (questions.length !== questionIds.length) {
      return errorResponse("One or more questions do not exist", 404);
    }

    const chapterMismatch = questions.some(
      (question) => question.chapterId.toString() !== chapterId
    );
    if (chapterMismatch) {
      return errorResponse(
        "All questions must belong to the specified chapter",
        400
      );
    }

    if (lessonId) {
      const lessonMismatch = questions.some(
        (question) => question.lessonId?.toString() !== lessonId
      );
      if (lessonMismatch) {
        return errorResponse(
          "All questions must belong to the specified lesson",
          400
        );
      }
    }

    if (quizType === "partQuiz") {
      const existingPartQuiz = await Quiz.findOne({
        lessonId,
        quizType: "partQuiz",
      });
      if (existingPartQuiz) {
        return errorResponse("A part quiz already exists for this lesson", 409);
      }
    }

    const quiz = await Quiz.create(parsed.data);

    if (quizType === "partQuiz" && lessonId) {
      await Lesson.findByIdAndUpdate(lessonId, { quizId: quiz._id });
    }

    return successResponse({ quiz }, 201);
  } catch (error) {
    if ((error as { code?: number }).code === 11000) {
      return errorResponse("A part quiz already exists for this lesson", 409);
    }
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
