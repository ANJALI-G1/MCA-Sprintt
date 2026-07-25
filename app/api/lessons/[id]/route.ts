import { NextRequest } from "next/server";
import mongoose from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/mongdb";
import Lesson from "@/models/Lesson";
import Chapter from "@/models/Chapter";
import { getAuthUserId } from "@/lib/auth";
import { successResponse, errorResponse } from "@/utils/apiResponse";

const exampleSchema = z.object({
  title: z.string().min(1, "example title is required"),
  body: z.string().min(1, "example body is required"),
});

const contentSchema = z.object({
  studyContent: z.string().min(1, "content.studyContent is required"),
  theoryNotes: z.string().min(1, "content.theoryNotes is required"),
  examples: z.array(exampleSchema).optional(),
});

const updateLessonSchema = z
  .object({
    chapterId: z.string().min(1, "chapterId is required"),
    levelNumber: z
      .string()
      .regex(/^L[1-9]\d*$/, "levelNumber must look like L1, L2, L6, ..."),
    accessTier: z.enum(["free", "premium"]),
    content: contentSchema,
    practiceQuestionIds: z.array(z.string()),
    quizId: z.string(),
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
      return errorResponse("Invalid lesson id", 400);
    }

    await connectDB();

    const lesson = await Lesson.findById(id);
    if (!lesson) {
      return errorResponse("Lesson not found", 404);
    }

    return successResponse({ lesson });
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
      return errorResponse("Invalid lesson id", 400);
    }

    const body = await request.json();
    const parsed = updateLessonSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0].message, 400);
    }

    await connectDB();

    const currentLesson = await Lesson.findById(id);
    if (!currentLesson) {
      return errorResponse("Lesson not found", 404);
    }

    if (parsed.data.chapterId) {
      if (!mongoose.Types.ObjectId.isValid(parsed.data.chapterId)) {
        return errorResponse("Invalid chapterId", 400);
      }

      const chapter = await Chapter.findById(parsed.data.chapterId);
      if (!chapter) {
        return errorResponse("Chapter not found", 404);
      }
    }

    if (parsed.data.chapterId || parsed.data.levelNumber) {
      const effectiveChapterId =
        parsed.data.chapterId ?? currentLesson.chapterId.toString();
      const effectiveLevelNumber =
        parsed.data.levelNumber ?? currentLesson.levelNumber;

      const duplicate = await Lesson.findOne({
        chapterId: effectiveChapterId,
        levelNumber: effectiveLevelNumber,
        _id: { $ne: id },
      });

      if (duplicate) {
        return errorResponse(
          "A lesson already exists for this chapter and level",
          409
        );
      }
    }

    const lesson = await Lesson.findByIdAndUpdate(id, parsed.data, {
      new: true,
      runValidators: true,
    });

    if (!lesson) {
      return errorResponse("Lesson not found", 404);
    }

    return successResponse({ lesson });
  } catch (error) {
    if ((error as { code?: number }).code === 11000) {
      return errorResponse(
        "A lesson already exists for this chapter and level",
        409
      );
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
      return errorResponse("Invalid lesson id", 400);
    }

    await connectDB();

    const lesson = await Lesson.findByIdAndDelete(id);
    if (!lesson) {
      return errorResponse("Lesson not found", 404);
    }

    return successResponse({ lesson });
  } catch {
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
