import mongoose, { Schema, Document, Types } from "mongoose";

export interface ILessonCompleted {
  lessonId: Types.ObjectId;
  levelNumber: "L1" | "L2" | "L3" | "L4" | "L5";
  quizScore: number;
  quizPassed: boolean;
  completedAt: Date;
}

export interface IChapterProgress {
  chapterId: Types.ObjectId;
  lessonsCompleted: ILessonCompleted[];
  chapterAssessment: {
    attempted: boolean;
    score: number | null;
    completedAt: Date | null;
  };
  status: "not_started" | "in_progress" | "completed";
}

export interface IProgress extends Document {
  userId: Types.ObjectId;
  currentStreak: number;
  streakFreezesRemaining: number;
  lastActiveDate: string | null;
  chapters: IChapterProgress[];
  createdAt: Date;
  updatedAt: Date;
}

const LessonCompletedSchema = new Schema<ILessonCompleted>(
  {
    lessonId: { type: Schema.Types.ObjectId, ref: "Lesson", required: true },
    levelNumber: {
      type: String,
      enum: ["L1", "L2", "L3", "L4", "L5"],
      required: true,
    },
    quizScore: { type: Number, required: true },
    quizPassed: { type: Boolean, required: true },
    completedAt: { type: Date, required: true },
  },
  { _id: false }
);

const ChapterProgressSchema = new Schema<IChapterProgress>(
  {
    chapterId: { type: Schema.Types.ObjectId, ref: "Chapter", required: true },
    lessonsCompleted: [LessonCompletedSchema],
    chapterAssessment: {
      attempted: { type: Boolean, default: false },
      score: { type: Number, default: null },
      completedAt: { type: Date, default: null },
    },
    status: {
      type: String,
      enum: ["not_started", "in_progress", "completed"],
      default: "not_started",
    },
  },
  { _id: false }
);

const ProgressSchema = new Schema<IProgress>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    currentStreak: { type: Number, default: 0 },
    streakFreezesRemaining: { type: Number, default: 0 },
    lastActiveDate: { type: String, default: null },
    chapters: [ChapterProgressSchema],
  },
  { timestamps: true }
);

export default mongoose.models.Progress ||
  mongoose.model<IProgress>("Progress", ProgressSchema, "progress");
