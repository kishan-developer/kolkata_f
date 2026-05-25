import { NextRequest } from "next/server";
import { serviceStore } from "@/lib/in-memory-store";
import { ok, fail } from "@/lib/api";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();
  const s = serviceStore.update(id, body);
  if (!s) return fail("Not found", 404);
  return ok(s);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  serviceStore.delete(id);
  return ok({ deleted: true });
}
