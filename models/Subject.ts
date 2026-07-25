import mongoose, { Schema, Document } from "mongoose";

export interface ISubject extends Document {
  examCode: string;
  subjectCode: string;
  name: string;
  schemaType: "TYPE_1_TECHNICAL_LANGUAGE" | "TYPE_2_MATH_LR";
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const SubjectSchema = new Schema<ISubject>(
  {
    examCode: { type: String, required: true },
    subjectCode: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    schemaType: {
      type: String,
      enum: ["TYPE_1_TECHNICAL_LANGUAGE", "TYPE_2_MATH_LR"],
      required: true,
    },
    order: { type: Number, required: true },
  },
  { timestamps: true }
);

SubjectSchema.index({ examCode: 1 });

export default mongoose.models.Subject ||
  mongoose.model<ISubject>("Subject", SubjectSchema, "subjects");
