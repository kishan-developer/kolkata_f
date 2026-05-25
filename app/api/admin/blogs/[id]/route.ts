import { NextRequest } from "next/server";
import { blogStore } from "@/lib/in-memory-store";
import { ok, fail } from "@/lib/api";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const blog = blogStore.getById(id);
  if (!blog) return fail("Not found", 404);
  return ok(blog);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();
  const blog = blogStore.update(id, body);
  if (!blog) return fail("Not found", 404);
  return ok(blog);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deleted = blogStore.delete(id);
  if (!deleted) return fail("Not found", 404);
  return ok({ deleted: true });
}
