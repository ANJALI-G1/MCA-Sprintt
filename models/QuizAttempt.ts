import mongoose, { Schema, Document, Types } from "mongoose";

export interface IQuizAttemptAnswer {
  questionId: Types.ObjectId;
  selectedOptionId: string;
  isCorrect: boolean;
  timeTakenSeconds: number;
}

export interface IQuizAttempt extends Document {
  userId: Types.ObjectId;
  quizId: Types.ObjectId;
  chapterId: Types.ObjectId;
  quizType: "partQuiz" | "chapterAssessment";
  answers: IQuizAttemptAnswer[];
  score: number;
  totalMarks: number;
  passed: boolean;
  weakTopics: string[];
  attemptedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const QuizAttemptAnswerSchema = new Schema<IQuizAttemptAnswer>(
  {
    questionId: { type: Schema.Types.ObjectId, ref: "Question", required: true },
    selectedOptionId: { type: String, required: true },
    isCorrect: { type: Boolean, required: true },
    timeTakenSeconds: { type: Number, required: true },
  },
  { _id: false }
);

const QuizAttemptSchema = new Schema<IQuizAttempt>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    quizId: { type: Schema.Types.ObjectId, ref: "Quiz", required: true },
    chapterId: { type: Schema.Types.ObjectId, ref: "Chapter", required: true },
    quizType: {
      type: String,
      enum: ["partQuiz", "chapterAssessment"],
      required: true,
    },
    answers: { type: [QuizAttemptAnswerSchema], required: true },
    score: { type: Number, required: true },
    totalMarks: { type: Number, required: true },
    passed: { type: Boolean, required: true },
    weakTopics: [{ type: String }],
    attemptedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

QuizAttemptSchema.index({ userId: 1, quizId: 1, attemptedAt: -1 });
QuizAttemptSchema.index({ userId: 1, chapterId: 1 });

export default mongoose.models.QuizAttempt ||
  mongoose.model<IQuizAttempt>("QuizAttempt", QuizAttemptSchema, "quizAttempts");
