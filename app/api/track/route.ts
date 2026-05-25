import { NextRequest, NextResponse } from "next/server";
import { UAParser } from "ua-parser-js";
import { connectDB } from "@/lib/db";
import { Event } from "@/models/Event";
import { VisitSession } from "@/models/Session";

function classifySource(referrer?: string): string {
  if (!referrer) return "direct";
  try {
    const u = new URL(referrer);
    const h = u.hostname.toLowerCase();
    if (/google\.|bing\.|yahoo\.|duckduckgo\./.test(h)) return "search";
    if (/facebook\.|instagram\.|twitter\.|x\.com|linkedin\.|youtube\.|t\.co/.test(h)) return "social";
    return "referral";
  } catch {
    return "direct";
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const events: Array<Record<string, any>> = Array.isArray(body.events) ? body.events : [body];
    const sessionId: string = body.sessionId;
    const visitorId: string | undefined = body.visitorId;
    if (!sessionId) return NextResponse.json({ ok: false, error: "sessionId required" }, { status: 400 });

    const ua = new UAParser(req.headers.get("user-agent") || "");
    const device = ua.getDevice().type || "desktop";
    const browser = ua.getBrowser().name || "";
    const os = ua.getOS().name || "";
    const country = req.headers.get("x-vercel-ip-country") || req.headers.get("cf-ipcountry") || "";
    const city = req.headers.get("x-vercel-ip-city") || "";

    // Upsert session
    const first = events[0] || {};
    const source = classifySource(first.referrer);
    const session = await VisitSession.findOneAndUpdate(
      { sessionId },
      {
        $setOnInsert: {
          sessionId,
          visitorId,
          startedAt: new Date(),
          landingPath: first.path,
          referrer: first.referrer,
          source,
          device,
          browser,
          os,
          country,
          city,
        },
        $set: { lastSeenAt: new Date(), exitPath: first.path },
        $inc: { pageViews: events.filter((e) => e.type === "page_view").length },
      },
      { upsert: true, new: true }
    );

    const docs = events.map((e) => ({
      sessionId,
      visitorId,
      type: e.type,
      path: e.path,
      referrer: e.referrer,
      source,
      target: e.target,
      scrollDepth: e.scrollDepth,
      timeSpentMs: e.timeSpentMs,
      meta: e.meta,
      at: e.at ? new Date(e.at) : new Date(),
    }));
    if (docs.length) await Event.insertMany(docs);

    return NextResponse.json({ ok: true, sessionId: session.sessionId });
  } catch (err) {
    console.error("[track]", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

// Allow image-pixel style usage for sendBeacon edge cases
export async function GET() {
  return new Response(null, { status: 204 });
}
