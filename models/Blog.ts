import { Schema, models, model } from "mongoose";

const BlogSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    excerpt: String,
    content: { type: String, default: "" },
    category: { type: String, index: true },
    tags: [String],
    author: String,
    authorRole: String,
    thumbnail: String,
    status: {
      type: String,
      enum: ["draft", "published", "scheduled"],
      default: "draft",
      index: true,
    },
    featured: { type: Boolean, default: false },
    publishAt: Date,
    publishedAt: Date,
    views: { type: Number, default: 0 },
    seo: {
      metaTitle: String,
      metaDescription: String,
    },
  },
  { timestamps: true }
);

export const Blog = models.Blog || model("Blog", BlogSchema);
