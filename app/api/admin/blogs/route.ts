import { NextRequest } from "next/server";
import { blogStore } from "@/lib/in-memory-store";
import { ok, fail } from "@/lib/api";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const status = searchParams.get("status") || undefined;
  const q = searchParams.get("q") || undefined;
  const items = blogStore.getAll({ status, q });
  return ok({ items });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body.title) return fail("Title required");
  const blog = blogStore.create(body);
  return ok(blog);
}
