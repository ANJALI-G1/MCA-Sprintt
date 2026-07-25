import { NextRequest } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongdb";
import Quiz from "@/models/Quiz";
import QuizAttempt, { IQuizAttemptAnswer } from "@/models/QuizAttempt";
import { getAuthUserId } from "@/lib/auth";
import { successResponse, errorResponse } from "@/utils/apiResponse";

export async function GET(request: NextRequest) {
  try {
    const userId = getAuthUserId(request);
    if (!userId) {
      return errorResponse("Authentication required", 401);
    }

    await connectDB();

    const attempts = await QuizAttempt.find({ userId }).sort({
      attemptedAt: -1,
    });

    const quizIds = [...new Set(attempts.map((a) => a.quizId.toString()))];
    const quizzes = await Quiz.find({ _id: { $in: quizIds } });
    const quizMap = new Map(
      quizzes.map((quiz) => [
        (quiz._id as mongoose.Types.ObjectId).toString(),
        quiz,
      ])
    );

    const results = attempts.map((attempt) => {
      const quiz = quizMap.get(attempt.quizId.toString());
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

      return {
        attemptId: attempt._id,
        quizId: attempt.quizId,
        chapterId: attempt.chapterId,
        quizType: attempt.quizType,
        score: attempt.score,
        totalMarks: attempt.totalMarks,
        passed: attempt.passed,
        correctAnswers,
        wrongAnswers,
        unanswered,
        percentage: Math.round(percentage * 100) / 100,
        weakTopics: attempt.weakTopics,
        attemptedAt: attempt.attemptedAt,
      };
    });

    return successResponse({ attempts: results });
  } catch {
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
