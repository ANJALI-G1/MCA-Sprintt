import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongdb";
import User from "@/models/User";
import { verifyToken } from "@/lib/auth";
import { successResponse, errorResponse } from "@/utils/apiResponse";

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("token")?.value;
    if (!token) {
      return errorResponse("Not authenticated", 401);
    }

    let payload;
    try {
      payload = verifyToken(token);
    } catch {
      return errorResponse("Invalid or expired session", 401);
    }

    await connectDB();

    const user = await User.findById(payload.userId);
    if (!user) {
      return errorResponse("User not found", 404);
    }

    return successResponse({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch {
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
