import { NextRequest } from "next/server";
import mongoose from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/mongdb";
import Chapter from "@/models/Chapter";
import Subject from "@/models/Subject";
import { getAuthUserId } from "@/lib/auth";
import { successResponse, errorResponse } from "@/utils/apiResponse";

const createChapterSchema = z.object({
  subjectId: z.string().min(1, "subjectId is required"),
  title: z.string().min(1, "title is required"),
  order: z.number().int("order must be an integer"),
  totalParts: z.number().int("totalParts must be an integer").optional(),
});

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const subjectId = request.nextUrl.searchParams.get("subjectId");
    const filter: Record<string, unknown> = {};

    if (subjectId) {
      if (!mongoose.Types.ObjectId.isValid(subjectId)) {
        return errorResponse("Invalid subjectId", 400);
      }
      filter.subjectId = subjectId;
    }

    const chapters = await Chapter.find(filter).sort({ order: 1 });

    return successResponse({ chapters });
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
    const parsed = createChapterSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0].message, 400);
    }

    const { subjectId } = parsed.data;
    if (!mongoose.Types.ObjectId.isValid(subjectId)) {
      return errorResponse("Invalid subjectId", 400);
    }

    await connectDB();

    const subject = await Subject.findById(subjectId);
    if (!subject) {
      return errorResponse("Subject not found", 404);
    }

    const chapter = await Chapter.create(parsed.data);

    return successResponse({ chapter }, 201);
  } catch {
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
