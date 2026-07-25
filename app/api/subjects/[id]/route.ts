import { NextRequest } from "next/server";
import mongoose from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/mongdb";
import Subject from "@/models/Subject";
import { getAuthUserId } from "@/lib/auth";
import { successResponse, errorResponse } from "@/utils/apiResponse";

const updateSubjectSchema = z
  .object({
    examCode: z.string().min(1, "examCode is required"),
    subjectCode: z.string().min(1, "subjectCode is required"),
    name: z.string().min(1, "name is required"),
    schemaType: z.enum(["TYPE_1_TECHNICAL_LANGUAGE", "TYPE_2_MATH_LR"]),
    order: z.number().int("order must be an integer"),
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
      return errorResponse("Invalid subject id", 400);
    }

    await connectDB();

    const subject = await Subject.findById(id);
    if (!subject) {
      return errorResponse("Subject not found", 404);
    }

    return successResponse({ subject });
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
      return errorResponse("Invalid subject id", 400);
    }

    const body = await request.json();
    const parsed = updateSubjectSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0].message, 400);
    }

    await connectDB();

    if (parsed.data.subjectCode) {
      const existing = await Subject.findOne({
        subjectCode: parsed.data.subjectCode,
        _id: { $ne: id },
      });
      if (existing) {
        return errorResponse("A subject with this subjectCode already exists", 409);
      }
    }

    const subject = await Subject.findByIdAndUpdate(id, parsed.data, {
      new: true,
      runValidators: true,
    });

    if (!subject) {
      return errorResponse("Subject not found", 404);
    }

    return successResponse({ subject });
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
      return errorResponse("Invalid subject id", 400);
    }

    await connectDB();

    const subject = await Subject.findByIdAndDelete(id);
    if (!subject) {
      return errorResponse("Subject not found", 404);
    }

    return successResponse({ subject });
  } catch {
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
