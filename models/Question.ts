import mongoose, { Schema, Document, Types } from "mongoose";

export interface IQuestionOption {
  id: string;
  text: string;
}

export interface IQuestion extends Document {
  subjectId: Types.ObjectId;
  chapterId: Types.ObjectId;
  lessonId: Types.ObjectId | null;
  usageContext: "practice" | "partQuiz" | "chapterAssessment";
  explanationType: "option-feedback" | "step-by-step";
  subjectSchemaGroup: "TYPE_1_TECHNICAL_LANGUAGE" | "TYPE_2_MATH_LR";
  topic: string;
  tags: string[];
  accessTier: "free" | "premium";
  questionText: string;
  media: {
    questionImage: string | null;
    optionImages: {
      A: string | null;
      B: string | null;
      C: string | null;
      D: string | null;
    };
    explanationImages: string[];
    diagramRef: string | null;
  };
  options: IQuestionOption[];
  correctOptionId: string;
  marks: { correct: number; incorrect: number };
  explanation: {
    type: "option-feedback" | "step-by-step";
    correctReason?: string;
    wrongReasons?: Map<string, string>;
    correctAnswerText?: string;
    stepByStepExplanation?: string;
  };
  subjectMeta?: {
    codeSnippet?: { language: string; code: string; expectedOutput?: string | null };
    vocabularyMeta?: Record<string, unknown>;
    mathMeta?: { formulaUsed?: string };
    lrMeta?: { lrType?: string };
  };
  createdAt: Date;
  updatedAt: Date;
}

const QuestionOptionSchema = new Schema<IQuestionOption>(
  {
    id: { type: String, required: true },
    text: { type: String, required: true },
  },
  { _id: false }
);

const QuestionSchema = new Schema<IQuestion>(
  {
    subjectId: { type: Schema.Types.ObjectId, ref: "Subject", required: true },
    chapterId: { type: Schema.Types.ObjectId, ref: "Chapter", required: true },
    lessonId: { type: Schema.Types.ObjectId, ref: "Lesson", default: null },
    usageContext: {
      type: String,
      enum: ["practice", "partQuiz", "chapterAssessment"],
      required: true,
    },
    explanationType: {
      type: String,
      enum: ["option-feedback", "step-by-step"],
      required: true,
    },
    subjectSchemaGroup: {
      type: String,
      enum: ["TYPE_1_TECHNICAL_LANGUAGE", "TYPE_2_MATH_LR"],
      required: true,
    },
    topic: { type: String, required: true },
    tags: [{ type: String }],
    accessTier: { type: String, enum: ["free", "premium"], default: "free" },
    questionText: { type: String, required: true },
    media: {
      questionImage: { type: String, default: null },
      optionImages: {
        A: { type: String, default: null },
        B: { type: String, default: null },
        C: { type: String, default: null },
        D: { type: String, default: null },
      },
      explanationImages: [{ type: String }],
      diagramRef: { type: String, default: null },
    },
    options: {
      type: [QuestionOptionSchema],
      required: true,
    },
    correctOptionId: { type: String, required: true },
    marks: {
      correct: { type: Number, required: true },
      incorrect: { type: Number, required: true },
    },
    explanation: {
      type: {
        type: String,
        enum: ["option-feedback", "step-by-step"],
        required: true,
      },
      correctReason: { type: String },
      wrongReasons: { type: Map, of: String },
      correctAnswerText: { type: String },
      stepByStepExplanation: { type: String },
    },
    subjectMeta: {
      codeSnippet: {
        language: { type: String },
        code: { type: String },
        expectedOutput: { type: String, default: null },
      },
      vocabularyMeta: { type: Schema.Types.Mixed },
      mathMeta: { formulaUsed: { type: String } },
      lrMeta: { lrType: { type: String } },
    },
  },
  { timestamps: true }
);

QuestionSchema.index({ chapterId: 1, lessonId: 1, usageContext: 1 });
QuestionSchema.index({ subjectId: 1, topic: 1 });
QuestionSchema.index({ tags: 1 });
QuestionSchema.index({ questionText: "text" });

export default mongoose.models.Question ||
  mongoose.model<IQuestion>("Question", QuestionSchema, "questions");
