import mongoose, { Schema, Document, Types } from "mongoose";

export interface IQuiz extends Document {
  chapterId: Types.ObjectId;
  lessonId: Types.ObjectId | null;
  quizType: "partQuiz" | "chapterAssessment";
  totalQuestions: number;
  totalMarks: number | null;
  durationMinutes: number | null;
  marksScheme: { correct: number; incorrect: number };
  questionIds: Types.ObjectId[];
  unlockRule: "previousQuizPassed" | "allLessonsAndQuizzesComplete";
  createdAt: Date;
  updatedAt: Date;
}

const QuizSchema = new Schema<IQuiz>(
  {
    chapterId: { type: Schema.Types.ObjectId, ref: "Chapter", required: true },
    lessonId: { type: Schema.Types.ObjectId, ref: "Lesson", default: null },
    quizType: {
      type: String,
      enum: ["partQuiz", "chapterAssessment"],
      required: true,
    },
    totalQuestions: { type: Number, required: true },
    totalMarks: { type: Number, default: null },
    durationMinutes: { type: Number, default: null },
    marksScheme: {
      correct: { type: Number, required: true },
      incorrect: { type: Number, required: true },
    },
    questionIds: [{ type: Schema.Types.ObjectId, ref: "Question" }],
    unlockRule: {
      type: String,
      enum: ["previousQuizPassed", "allLessonsAndQuizzesComplete"],
      required: true,
    },
  },
  { timestamps: true }
);

QuizSchema.index(
  { lessonId: 1 },
  { unique: true, partialFilterExpression: { quizType: "partQuiz" } }
);
QuizSchema.index({ chapterId: 1, quizType: 1 });

export default mongoose.models.Quiz ||
  mongoose.model<IQuiz>("Quiz", QuizSchema, "quizzes");
