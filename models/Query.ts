import mongoose, { Schema, models, model } from "mongoose";

const NoteSchema = new Schema(
  {
    by: { type: Schema.Types.ObjectId, ref: "User" },
    byName: String,
    text: String,
    at: { type: Date, default: Date.now },
  },
  { _id: true }
);

const TimelineSchema = new Schema(
  {
    status: String,
    by: { type: Schema.Types.ObjectId, ref: "User" },
    byName: String,
    at: { type: Date, default: Date.now },
  },
  { _id: true }
);

const QuerySchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, index: true },
    phone: String,
    message: { type: String, required: true },
    pageOrigin: { type: String, index: true },
    source: String,
    status: {
      type: String,
      enum: ["new", "in_progress", "resolved"],
      default: "new",
      index: true,
    },
    assignedTo: { type: Schema.Types.ObjectId, ref: "User", index: true },
    assignedName: String,
    notes: [NoteSchema],
    timeline: [TimelineSchema],
  },
  { timestamps: true }
);

export const Query = models.Query || model("Query", QuerySchema);
