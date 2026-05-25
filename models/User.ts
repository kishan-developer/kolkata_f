import mongoose, { Schema, type InferSchemaType, models, model } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true, lowercase: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: [
        "super_admin",
        "content_manager",
        "blog_editor",
        "marketing_analyst",
        "course_manager",
      ],
      default: "content_manager",
    },
    active: { type: Boolean, default: true },
    lastLogin: Date,
  },
  { timestamps: true }
);

export type UserDoc = InferSchemaType<typeof UserSchema> & { _id: mongoose.Types.ObjectId };
export const User = models.User || model("User", UserSchema);
