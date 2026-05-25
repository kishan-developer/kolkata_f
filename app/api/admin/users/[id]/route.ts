import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { userStore } from "@/lib/in-memory-store";
import { ok, fail, requirePermission } from "@/lib/api";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requirePermission(req, "users");
  if (auth instanceof Response) return auth;
  const { id } = await params;
  const body = await req.json();
  if (body.password) {
    (body as any).passwordHash = await bcrypt.hash(body.password, 10);
    delete body.password;
  }
  const u = userStore.update(id, body);
  if (!u) return fail("Not found", 404);
  // Remove passwordHash from response
  const { passwordHash, ...userWithoutHash } = u as any;
  return ok(userWithoutHash);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requirePermission(req, "users");
  if (auth instanceof Response) return auth;
  const { id } = await params;
  userStore.delete(id);
  return ok({ deleted: true });
}
