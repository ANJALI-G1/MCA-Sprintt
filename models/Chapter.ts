import mongoose, { Schema, Document, Types } from "mongoose";

export interface IChapter extends Document {
  subjectId: Types.ObjectId;
  title: string;
  order: number;
  totalParts: number;
  createdAt: Date;
  updatedAt: Date;
}

const ChapterSchema = new Schema<IChapter>(
  {
    subjectId: { type: Schema.Types.ObjectId, ref: "Subject", required: true },
    title: { type: String, required: true },
    order: { type: Number, required: true },
    totalParts: { type: Number, default: 5 },
  },
  { timestamps: true }
);

ChapterSchema.index({ subjectId: 1, order: 1 });

export default mongoose.models.Chapter ||
  mongoose.model<IChapter>("Chapter", ChapterSchema, "chapters");
