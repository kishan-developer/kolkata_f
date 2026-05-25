import { Schema, models, model } from "mongoose";

const ServiceSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    category: String,
    icon: String,
    shortDesc: String,
    longDesc: String,
    gallery: [String],
    status: { type: String, enum: ["active", "inactive"], default: "active", index: true },
    order: { type: Number, default: 0 },
    clicks: { type: Number, default: 0 },
    seo: {
      metaTitle: String,
      metaDescription: String,
    },
  },
  { timestamps: true }
);

export const Service = models.Service || model("Service", ServiceSchema);
