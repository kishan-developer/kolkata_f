import { Schema, models, model } from "mongoose";

const SessionSchema = new Schema(
  {
    sessionId: { type: String, required: true, unique: true, index: true },
    visitorId: { type: String, index: true },
    isNew: { type: Boolean, default: true },
    startedAt: { type: Date, default: Date.now, index: true },
    lastSeenAt: { type: Date, default: Date.now, index: true },
    endedAt: Date,
    landingPath: String,
    exitPath: String,
    referrer: String,
    source: String,
    device: String, // mobile | tablet | desktop
    browser: String,
    os: String,
    country: String,
    city: String,
    pageViews: { type: Number, default: 0 },
    durationMs: { type: Number, default: 0 },
    converted: { type: Boolean, default: false },
  },
  { timestamps: false }
);

export const VisitSession = models.VisitSession || model("VisitSession", SessionSchema);
