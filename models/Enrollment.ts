import { Schema, models, model } from "mongoose";

const EnrollmentSchema = new Schema(
  {
    course: { type: Schema.Types.ObjectId, ref: "Course", required: true, index: true },
    name: String,
    email: { type: String, index: true },
    phone: String,
    status: {
      type: String,
      enum: ["inquiry", "enrolled", "completed", "cancelled"],
      default: "inquiry",
      index: true,
    },
    paymentStatus: { type: String, enum: ["unpaid", "paid", "refunded"], default: "unpaid" },
    amount: Number,
    notes: String,
  },
  { timestamps: true }
);

export const Enrollment = models.Enrollment || model("Enrollment", EnrollmentSchema);
