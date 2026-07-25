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

const updateQuizSchema = z
  .object({
    chapterId: z.string().min(1, "chapterId is required"),
    lessonId: z.string().nullable(),
    quizType: z.enum(QUIZ_TYPES),
    totalQuestions: z.number().int().positive("totalQuestions must be > 0"),
    totalMarks: z.number().min(0, "totalMarks must be >= 0").nullable(),
    durationMinutes: z
      .number()
      .positive("durationMinutes must be > 0")
      .nullable(),
    marksScheme: marksSchemeSchema,
    questionIds: z
      .array(z.string())
      .min(1, "questionIds must contain at least one question"),
    unlockRule: z.enum(UNLOCK_RULES),
  })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  })
  .refine(
    (data) =>
      !data.questionIds ||
      new Set(data.questionIds).size === data.questionIds.length,
    { message: "questionIds must be unique", path: ["questionIds"] }
  );

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return errorResponse("Invalid quiz id", 400);
    }

    await connectDB();

    const quiz = await Quiz.findById(id);
    if (!quiz) {
      return errorResponse("Quiz not found", 404);
    }

    return successResponse({ quiz });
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
      return errorResponse("Invalid quiz id", 400);
    }

    const body = await request.json();
    const parsed = updateQuizSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0].message, 400);
    }

    await connectDB();

    const currentQuiz = await Quiz.findById(id);
    if (!currentQuiz) {
      return errorResponse("Quiz not found", 404);
    }

    const data = parsed.data;
    const lessonIdProvided = Object.prototype.hasOwnProperty.call(
      data,
      "lessonId"
    );

    if (data.chapterId && !mongoose.Types.ObjectId.isValid(data.chapterId)) {
      return errorResponse("Invalid chapterId", 400);
    }
    if (data.lessonId && !mongoose.Types.ObjectId.isValid(data.lessonId)) {
      return errorResponse("Invalid lessonId", 400);
    }
    if (data.questionIds) {
      for (const questionId of data.questionIds) {
        if (!mongoose.Types.ObjectId.isValid(questionId)) {
          return errorResponse("Invalid questionId in questionIds", 400);
        }
      }
    }

    const effectiveChapterId: string =
      data.chapterId ?? currentQuiz.chapterId.toString();
    const effectiveLessonId: string | null = lessonIdProvided
      ? (data.lessonId ?? null)
      : currentQuiz.lessonId
        ? currentQuiz.lessonId.toString()
        : null;
    const effectiveQuizType = data.quizType ?? currentQuiz.quizType;
    const effectiveQuestionIds: string[] =
      data.questionIds ??
      currentQuiz.questionIds.map((questionId: mongoose.Types.ObjectId) =>
        questionId.toString()
      );

    if (effectiveQuizType === "partQuiz" && !effectiveLessonId) {
      return errorResponse(
        "lessonId is required when quizType is partQuiz",
        400
      );
    }
    if (effectiveQuizType === "chapterAssessment" && effectiveLessonId) {
      return errorResponse(
        "lessonId must be null when quizType is chapterAssessment",
        400
      );
    }

    if (data.chapterId || lessonIdProvided || data.questionIds) {
      const chapter = await Chapter.findById(effectiveChapterId);
      if (!chapter) {
        return errorResponse("Chapter not found", 404);
      }

      if (effectiveLessonId) {
        const lesson = await Lesson.findById(effectiveLessonId);
        if (!lesson) {
          return errorResponse("Lesson not found", 404);
        }
      }

      const questions = await Question.find({
        _id: { $in: effectiveQuestionIds },
      });
      if (questions.length !== effectiveQuestionIds.length) {
        return errorResponse("One or more questions do not exist", 404);
      }

      const chapterMismatch = questions.some(
        (question) => question.chapterId.toString() !== effectiveChapterId
      );
      if (chapterMismatch) {
        return errorResponse(
          "All questions must belong to the specified chapter",
          400
        );
      }

      if (effectiveLessonId) {
        const lessonMismatch = questions.some(
          (question) => question.lessonId?.toString() !== effectiveLessonId
        );
        if (lessonMismatch) {
          return errorResponse(
            "All questions must belong to the specified lesson",
            400
          );
        }
      }
    }

    if (
      effectiveQuizType === "partQuiz" &&
      (lessonIdProvided || data.quizType)
    ) {
      const duplicate = await Quiz.findOne({
        lessonId: effectiveLessonId,
        quizType: "partQuiz",
        _id: { $ne: id },
      });
      if (duplicate) {
        return errorResponse(
          "A part quiz already exists for this lesson",
          409
        );
      }
    }

    const quiz = await Quiz.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });

    if (!quiz) {
      return errorResponse("Quiz not found", 404);
    }

    return successResponse({ quiz });
  } catch (error) {
    if ((error as { code?: number }).code === 11000) {
      return errorResponse("A part quiz already exists for this lesson", 409);
    }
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
      return errorResponse("Invalid quiz id", 400);
    }

    await connectDB();

    const quiz = await Quiz.findByIdAndDelete(id);
    if (!quiz) {
      return errorResponse("Quiz not found", 404);
    }

    return successResponse({ quiz });
  } catch {
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
