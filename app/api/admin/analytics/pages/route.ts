import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db";
import { Event } from "@/models/Event";
import { VisitSession } from "@/models/Session";
import { Query } from "@/models/Query";
import { ok } from "@/lib/api";

export async function GET(req: NextRequest) {
  await connectDB();
  const { searchParams } = req.nextUrl;
  const days = Number(searchParams.get("days") || 30);
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  // Per-page aggregates
  const perPageViews = await Event.aggregate([
    { $match: { type: "page_view", at: { $gte: since } } },
    {
      $group: {
        _id: "$path",
        views: { $sum: 1 },
        uniqueSessions: { $addToSet: "$sessionId" },
        avgTimeMs: { $avg: "$timeSpentMs" },
      },
    },
    {
      $project: {
        path: "$_id",
        views: 1,
        unique: { $size: "$uniqueSessions" },
        avgTimeMs: 1,
        _id: 0,
      },
    },
    { $sort: { views: -1 } },
  ]);

  // Bounce per landing path: sessions with pageViews <= 1
  const bounceAgg = await VisitSession.aggregate([
    { $match: { startedAt: { $gte: since } } },
    {
      $group: {
        _id: "$landingPath",
        total: { $sum: 1 },
        bounced: { $sum: { $cond: [{ $lte: ["$pageViews", 1] }, 1, 0] } },
      },
    },
  ]);
  const bounceMap = new Map(bounceAgg.map((b: any) => [b._id, b.total ? b.bounced / b.total : 0]));

  // Conversions per page (queries with that pageOrigin)
  const convAgg = await Query.aggregate([
    { $match: { createdAt: { $gte: since } } },
    { $group: { _id: "$pageOrigin", count: { $sum: 1 } } },
  ]);
  const convMap = new Map(convAgg.map((c: any) => [c._id, c.count]));

  const items = perPageViews.map((p: any) => ({
    path: p.path,
    views: p.views,
    unique: p.unique,
    avgTimeMs: Math.round(p.avgTimeMs || 0),
    bounceRate: bounceMap.get(p.path) || 0,
    conversions: convMap.get(p.path) || 0,
  }));

  return ok({ items });
}
