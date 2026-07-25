import mongoose, { Schema, Document, Types } from "mongoose";

export interface ILessonExample {
  title: string;
  body: string;
}

export interface ILesson extends Document {
  chapterId: Types.ObjectId;
  levelNumber: string;
  accessTier: "free" | "premium";
  content: {
    studyContent: string;
    theoryNotes: string;
    examples: ILessonExample[];
  };
  practiceQuestionIds: Types.ObjectId[];
  quizId: Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

const LessonExampleSchema = new Schema<ILessonExample>(
  {
    title: { type: String, required: true },
    body: { type: String, required: true },
  },
  { _id: false }
);

const LessonSchema = new Schema<ILesson>(
  {
    chapterId: { type: Schema.Types.ObjectId, ref: "Chapter", required: true },
    levelNumber: {
      type: String,
      match: [/^L[1-9]\d*$/, "levelNumber must look like L1, L2, L6, ..."],
      required: true,
    },
    accessTier: { type: String, enum: ["free", "premium"], default: "free" },
    content: {
      studyContent: { type: String, required: true },
      theoryNotes: { type: String, required: true },
      examples: [LessonExampleSchema],
    },
    practiceQuestionIds: [{ type: Schema.Types.ObjectId, ref: "Question" }],
    quizId: { type: Schema.Types.ObjectId, ref: "Quiz", default: null },
  },
  { timestamps: true }
);

LessonSchema.index({ chapterId: 1, levelNumber: 1 }, { unique: true });

export default mongoose.models.Lesson ||
  mongoose.model<ILesson>("Lesson", LessonSchema, "lessons");
