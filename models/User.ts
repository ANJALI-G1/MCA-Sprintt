import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  googleId: string | null;
  role: "student" | "admin";
  subscriptionStatus: "free" | "premium";
  subscriptionExpiresAt: Date | null;
  razorpayCustomerId: string | null;
  lastLoginAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false },
    googleId: { type: String, unique: true, sparse: true },
    role: { type: String, enum: ["student", "admin"], default: "student" },
    subscriptionStatus: {
      type: String,
      enum: ["free", "premium"],
      default: "free",
    },
    subscriptionExpiresAt: { type: Date, default: null },
    razorpayCustomerId: { type: String, default: null },
    lastLoginAt: { type: Date, default: null },
  },
  { timestamps: true }
);

UserSchema.index({ razorpayCustomerId: 1 });

export default mongoose.models.User ||
  mongoose.model<IUser>("User", UserSchema, "users");
