import { NextRequest } from "next/server";
import { courseStore } from "@/lib/in-memory-store";
import { ok, fail } from "@/lib/api";

export async function GET() {
  const items = courseStore.getAll();
  return ok({ items });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body.name) return fail("Name required");
  const c = courseStore.create(body);
  return ok(c);
}
