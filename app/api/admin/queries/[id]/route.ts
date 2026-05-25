import { NextRequest } from "next/server";
import { queryStore } from "@/lib/in-memory-store";
import { ok, fail } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const q = queryStore.getById(id);
  if (!q) return fail("Not found", 404);
  return ok(q);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();
  const user = await getCurrentUser();
  const q = queryStore.getById(id);
  if (!q) return fail("Not found", 404);

  const updates: any = {};
  if (body.status && body.status !== q.status) {
    updates.status = body.status;
    const timeline = q.timeline || [];
    timeline.push({ status: body.status, by: user?.uid, byName: user?.name, at: new Date().toISOString() });
    updates.timeline = timeline;
  }
  if (body.assignedTo !== undefined) {
    updates.assignedTo = body.assignedTo;
    updates.assignedName = body.assignedName;
  }
  if (body.addNote) {
    const notes = q.notes || [];
    notes.push({
      by: user?.uid,
      byName: user?.name,
      text: body.addNote,
      at: new Date().toISOString(),
    });
    updates.notes = notes;
  }
  const updated = queryStore.update(id, updates);
  return ok(updated);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  queryStore.delete(id);
  return ok({ deleted: true });
}
