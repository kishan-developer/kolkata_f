import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Query } from "@/models/Query";
import { Notification } from "@/models/Notification";
import { sendMail } from "@/lib/mail";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { name, email, phone, message, pageOrigin, source } = await req.json();
    if (!name || !email || !message) {
      return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 400 });
    }
    const q = await Query.create({
      name,
      email,
      phone,
      message,
      pageOrigin: pageOrigin || req.headers.get("referer") || "",
      source,
      status: "new",
      timeline: [{ status: "new", at: new Date(), byName: "system" }],
    });

    // Notify admins (broadcast)
    await Notification.create({
      type: "new_query",
      title: "New user query",
      message: `${name} sent a query`,
      link: `/admin/queries/${q._id}`,
    });

    // Best-effort confirmation email
    try {
      await sendMail({
        to: email,
        subject: "We received your enquiry — Media FleetBlue",
        html: `<p>Hi ${name},</p><p>Thanks for reaching out. Our team will get back to you shortly.</p><p>— Media FleetBlue</p>`,
      });
    } catch {
      /* ignore mail errors */
    }

    return NextResponse.json({ ok: true, id: q._id });
  } catch (err) {
    console.error("[contact]", err);
    return NextResponse.json({ ok: false, error: "Failed" }, { status: 500 });
  }
}
