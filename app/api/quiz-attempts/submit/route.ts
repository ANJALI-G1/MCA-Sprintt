import { NextRequest } from "next/server";
import mongoose from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/mongdb";
import Quiz from "@/models/Quiz";
import Question from "@/models/Question";
import QuizAttempt from "@/models/QuizAttempt";
import { getAuthUserId } from "@/lib/auth";
import { successResponse, errorResponse } from "@/utils/apiResponse";

const answerSchema = z.object({
  questionId: z.string().min(1, "questionId is required"),
  selectedOptionId: z.enum(["A", "B", "C", "D"]),
  timeTakenSeconds: z.number().nonnegative().optional(),
});

const submitQuizAttemptSchema = z
  .object({
    quizId: z.string().min(1, "quizId is required"),
    answers: z.array(answerSchema),
  })
  .refine(
    (data) =>
      new Set(data.answers.map((a) => a.questionId)).size ===
      data.answers.length,
    { message: "Duplicate questionId in answers", path: ["answers"] }
  );

export async function POST(request: NextRequest) {
  try {
    const userId = getAuthUserId(request);
    if (!userId) {
      return errorResponse("Authentication required", 401);
    }

    const body = await request.json();
    const parsed = submitQuizAttemptSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0].message, 400);
    }

    const { quizId, answers } = parsed.data;

    if (!mongoose.Types.ObjectId.isValid(quizId)) {
      return errorResponse("Invalid quizId", 400);
    }

    for (const answer of answers) {
      if (!mongoose.Types.ObjectId.isValid(answer.questionId)) {
        return errorResponse("Invalid questionId in answers", 400);
      }
    }

    await connectDB();

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return errorResponse("Quiz not found", 404);
    }

    const quizQuestionIds = quiz.questionIds.map(
      (questionId: mongoose.Types.ObjectId) => questionId.toString()
    );
    const quizQuestionIdSet = new Set(quizQuestionIds);

    const invalidAnswer = answers.find(
      (answer) => !quizQuestionIdSet.has(answer.questionId)
    );
    if (invalidAnswer) {
      return errorResponse(
        "One or more answers reference a question that is not part of this quiz",
        400
      );
    }

    const questions = await Question.find({ _id: { $in: quiz.questionIds } });
    if (questions.length !== quiz.questionIds.length) {
      return errorResponse("Quiz question data is inconsistent", 500);
    }

    const questionMap = new Map(
      questions.map((question) => [
        (question._id as mongoose.Types.ObjectId).toString(),
        question,
      ])
    );
    const answerMap = new Map(
      answers.map((answer) => [answer.questionId, answer])
    );

    const storedAnswers: {
      questionId: string;
      selectedOptionId: string;
      isCorrect: boolean;
      timeTakenSeconds: number;
    }[] = [];

    let correctAnswers = 0;
    let wrongAnswers = 0;
    let unanswered = 0;
    let score = 0;
    const weakTopicsSet = new Set<string>();

    for (const questionId of quizQuestionIds) {
      const question = questionMap.get(questionId);
      if (!question) continue;

      const answer = answerMap.get(questionId);

      if (!answer) {
        unanswered += 1;
        continue;
      }

      const isCorrect = answer.selectedOptionId === question.correctOptionId;

      storedAnswers.push({
        questionId,
        selectedOptionId: answer.selectedOptionId,
        isCorrect,
        timeTakenSeconds: answer.timeTakenSeconds ?? 0,
      });

      if (isCorrect) {
        correctAnswers += 1;
        score += quiz.marksScheme.correct;
      } else {
        wrongAnswers += 1;
        score += quiz.marksScheme.incorrect;
        weakTopicsSet.add(question.topic);
      }
    }

    // Quiz.totalMarks is nullable (open item per Database.md, esp. for
    // chapterAssessment) — fall back to questionCount * marksScheme.correct
    // so percentage/pass calculations always have a usable denominator.
    const totalMarks =
      quiz.totalMarks ?? quiz.questionIds.length * quiz.marksScheme.correct;
    const percentage = totalMarks > 0 ? (score / totalMarks) * 100 : 0;

    // No explicit passing-threshold field exists anywhere on the Quiz model.
    // Defaulting to a standard 50% pass mark until a real threshold is defined.
    const passed = totalMarks > 0 && percentage >= 50;

    const quizAttempt = await QuizAttempt.create({
      userId,
      quizId,
      chapterId: quiz.chapterId,
      quizType: quiz.quizType,
      answers: storedAnswers,
      score,
      totalMarks,
      passed,
      weakTopics: Array.from(weakTopicsSet),
      attemptedAt: new Date(),
    });

    return successResponse(
      {
        attemptId: quizAttempt._id,
        score,
        correctAnswers,
        wrongAnswers,
        unanswered,
        percentage: Math.round(percentage * 100) / 100,
      },
      201
    );
  } catch {
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
