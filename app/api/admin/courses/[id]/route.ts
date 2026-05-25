import { NextRequest } from "next/server";
import { courseStore } from "@/lib/in-memory-store";
import { ok, fail } from "@/lib/api";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = courseStore.getById(id);
  if (!c) return fail("Not found", 404);
  return ok(c);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();
  const c = courseStore.update(id, body);
  if (!c) return fail("Not found", 404);
  return ok(c);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  courseStore.delete(id);
  return ok({ deleted: true });
}
