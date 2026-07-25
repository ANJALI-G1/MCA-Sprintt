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

const createLessonSchema = z.object({
  chapterId: z.string().min(1, "chapterId is required"),
  levelNumber: z
    .string()
    .regex(/^L[1-9]\d*$/, "levelNumber must look like L1, L2, L6, ..."),
  accessTier: z.enum(["free", "premium"]).optional(),
  content: contentSchema,
  practiceQuestionIds: z.array(z.string()).optional(),
  quizId: z.string().optional(),
});

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const chapterId = request.nextUrl.searchParams.get("chapterId");
    const filter: Record<string, unknown> = {};

    if (chapterId) {
      if (!mongoose.Types.ObjectId.isValid(chapterId)) {
        return errorResponse("Invalid chapterId", 400);
      }
      filter.chapterId = chapterId;
    }

    const lessons = await Lesson.find(filter).sort({ chapterId: 1, levelNumber: 1 });

    return successResponse({ lessons });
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
    const parsed = createLessonSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0].message, 400);
    }

    const { chapterId, levelNumber } = parsed.data;
    if (!mongoose.Types.ObjectId.isValid(chapterId)) {
      return errorResponse("Invalid chapterId", 400);
    }

    await connectDB();

    const chapter = await Chapter.findById(chapterId);
    if (!chapter) {
      return errorResponse("Chapter not found", 404);
    }

    const existing = await Lesson.findOne({ chapterId, levelNumber });
    if (existing) {
      return errorResponse(
        "A lesson already exists for this chapter and level",
        409
      );
    }

    const lesson = await Lesson.create(parsed.data);

    return successResponse({ lesson }, 201);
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
