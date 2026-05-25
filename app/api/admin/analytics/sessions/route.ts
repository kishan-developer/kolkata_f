import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db";
import { VisitSession } from "@/models/Session";
import { Event } from "@/models/Event";
import { ok } from "@/lib/api";

export async function GET(req: NextRequest) {
  await connectDB();
  const { searchParams } = req.nextUrl;
  const sessionId = searchParams.get("sessionId");

  if (sessionId) {
    const session = await VisitSession.findOne({ sessionId }).lean();
    const events = await Event.find({ sessionId }).sort({ at: 1 }).lean();
    return ok({ session, events });
  }

  const days = Number(searchParams.get("days") || 7);
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  const items = await VisitSession.find({ startedAt: { $gte: since } })
    .sort({ startedAt: -1 })
    .limit(200)
    .lean();
  return ok({ items });
}
