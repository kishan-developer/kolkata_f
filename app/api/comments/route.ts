import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Comment } from "@/models/Comment";

export async function POST(req: NextRequest) {
  await connectDB();
  const { blog, name, email, text } = await req.json();
  if (!blog || !name || !text) return NextResponse.json({ ok: false }, { status: 400 });
  const c = await Comment.create({ blog, name, email, text, status: "pending" });
  return NextResponse.json({ ok: true, id: c._id });
}
