import { NextRequest } from "next/server";
import mongoose from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/mongdb";
import Chapter from "@/models/Chapter";
import Subject from "@/models/Subject";
import { getAuthUserId } from "@/lib/auth";
import { successResponse, errorResponse } from "@/utils/apiResponse";

const updateChapterSchema = z
  .object({
    subjectId: z.string().min(1, "subjectId is required"),
    title: z.string().min(1, "title is required"),
    order: z.number().int("order must be an integer"),
    totalParts: z.number().int("totalParts must be an integer"),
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
      return errorResponse("Invalid chapter id", 400);
    }

    await connectDB();

    const chapter = await Chapter.findById(id);
    if (!chapter) {
      return errorResponse("Chapter not found", 404);
    }

    return successResponse({ chapter });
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
      return errorResponse("Invalid chapter id", 400);
    }

    const body = await request.json();
    const parsed = updateChapterSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0].message, 400);
    }

    await connectDB();

    if (parsed.data.subjectId) {
      if (!mongoose.Types.ObjectId.isValid(parsed.data.subjectId)) {
        return errorResponse("Invalid subjectId", 400);
      }

      const subject = await Subject.findById(parsed.data.subjectId);
      if (!subject) {
        return errorResponse("Subject not found", 404);
      }
    }

    const chapter = await Chapter.findByIdAndUpdate(id, parsed.data, {
      new: true,
      runValidators: true,
    });

    if (!chapter) {
      return errorResponse("Chapter not found", 404);
    }

    return successResponse({ chapter });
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
      return errorResponse("Invalid chapter id", 400);
    }

    await connectDB();

    const chapter = await Chapter.findByIdAndDelete(id);
    if (!chapter) {
      return errorResponse("Chapter not found", 404);
    }

    return successResponse({ chapter });
  } catch {
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
