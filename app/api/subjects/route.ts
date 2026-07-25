import { NextRequest } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/mongdb";
import Subject from "@/models/Subject";
import { getAuthUserId } from "@/lib/auth";
import { successResponse, errorResponse } from "@/utils/apiResponse";

const createSubjectSchema = z.object({
  examCode: z.string().min(1, "examCode is required"),
  subjectCode: z.string().min(1, "subjectCode is required"),
  name: z.string().min(1, "name is required"),
  schemaType: z.enum(["TYPE_1_TECHNICAL_LANGUAGE", "TYPE_2_MATH_LR"]),
  order: z.number().int("order must be an integer"),
});

export async function GET() {
  try {
    await connectDB();

    const subjects = await Subject.find().sort({ order: 1 });

    return successResponse({ subjects });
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
    const parsed = createSubjectSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0].message, 400);
    }

    await connectDB();

    const existing = await Subject.findOne({
      subjectCode: parsed.data.subjectCode,
    });
    if (existing) {
      return errorResponse("A subject with this subjectCode already exists", 409);
    }

    const subject = await Subject.create(parsed.data);

    return successResponse({ subject }, 201);
  } catch {
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
