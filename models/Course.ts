import { Schema, models, model } from "mongoose";

const LessonSchema = new Schema(
  {
    title: String,
    videoUrl: String,
    duration: String,
    files: [{ name: String, url: String }],
  },
  { _id: true }
);

const ModuleSchema = new Schema(
  {
    title: String,
    lessons: [LessonSchema],
  },
  { _id: true }
);

const CourseSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    category: String,
    instructor: String,
    duration: String,
    price: { type: Number, default: 0 },
    thumbnail: String,
    description: String,
    status: { type: String, enum: ["active", "inactive"], default: "active", index: true },
    modules: [ModuleSchema],
    enrollmentsCount: { type: Number, default: 0 },
    seo: {
      metaTitle: String,
      metaDescription: String,
    },
  },
  { timestamps: true }
);

export const Course = models.Course || model("Course", CourseSchema);
