import { NextRequest } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongdb";
import Quiz from "@/models/Quiz";
import QuizAttempt, { IQuizAttemptAnswer } from "@/models/QuizAttempt";
import { getAuthUserId } from "@/lib/auth";
import { successResponse, errorResponse } from "@/utils/apiResponse";

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const userId = getAuthUserId(request);
    if (!userId) {
      return errorResponse("Authentication required", 401);
    }

    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return errorResponse("Invalid attempt id", 400);
    }

    await connectDB();

    const attempt = await QuizAttempt.findById(id);
    if (!attempt) {
      return errorResponse("Quiz attempt not found", 404);
    }

    if (attempt.userId.toString() !== userId) {
      return errorResponse("You do not have access to this quiz attempt", 403);
    }

    const quiz = await Quiz.findById(attempt.quizId);

    const totalQuestions = quiz?.totalQuestions ?? attempt.answers.length;
    const unanswered = Math.max(totalQuestions - attempt.answers.length, 0);
    const correctAnswers = attempt.answers.filter(
      (a: IQuizAttemptAnswer) => a.isCorrect
    ).length;
    const wrongAnswers = attempt.answers.filter(
      (a: IQuizAttemptAnswer) => !a.isCorrect
    ).length;
    const percentage =
      attempt.totalMarks > 0 ? (attempt.score / attempt.totalMarks) * 100 : 0;
    const timeTakenSeconds = attempt.answers.reduce(
      (sum: number, a: IQuizAttemptAnswer) => sum + (a.timeTakenSeconds ?? 0),
      0
    );

    return successResponse({
      attemptId: attempt._id,
      answers: attempt.answers,
      score: attempt.score,
      totalMarks: attempt.totalMarks,
      passed: attempt.passed,
      correctAnswers,
      wrongAnswers,
      unanswered,
      percentage: Math.round(percentage * 100) / 100,
      weakTopics: attempt.weakTopics,
      timeTakenSeconds,
      attemptedAt: attempt.attemptedAt,
      quiz: quiz
        ? {
            id: quiz._id,
            chapterId: quiz.chapterId,
            lessonId: quiz.lessonId,
            quizType: quiz.quizType,
            totalQuestions: quiz.totalQuestions,
            totalMarks: quiz.totalMarks,
            durationMinutes: quiz.durationMinutes,
            marksScheme: quiz.marksScheme,
            unlockRule: quiz.unlockRule,
          }
        : null,
    });
  } catch {
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
