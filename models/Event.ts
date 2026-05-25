import { Schema, models, model } from "mongoose";

// Granular user-behaviour events
const EventSchema = new Schema(
  {
    sessionId: { type: String, required: true, index: true },
    visitorId: { type: String, index: true }, // long-lived cookie id
    type: {
      type: String,
      enum: [
        "page_view",
        "page_leave",
        "click",
        "form_open",
        "form_submit",
        "scroll",
        "custom",
      ],
      required: true,
      index: true,
    },
    path: { type: String, index: true },
    referrer: String,
    source: { type: String, index: true }, // direct | search | social | referral
    target: String, // for clicks: button id/label
    scrollDepth: Number,
    timeSpentMs: Number,
    meta: Schema.Types.Mixed,
    at: { type: Date, default: Date.now, index: true },
  },
  { timestamps: false }
);

EventSchema.index({ path: 1, at: -1 });
EventSchema.index({ sessionId: 1, at: 1 });

export const Event = models.Event || model("Event", EventSchema);
