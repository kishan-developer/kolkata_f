import { Schema, models, model } from "mongoose";

const NotificationSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", index: true }, // null => broadcast to all admins
    type: {
      type: String,
      enum: [
        "new_query",
        "daily_summary",
        "blog_scheduled",
        "low_perf_page",
        "course_enrollment",
        "system",
      ],
      required: true,
    },
    title: String,
    message: String,
    link: String,
    read: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

export const Notification = models.Notification || model("Notification", NotificationSchema);
