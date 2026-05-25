import { NextRequest } from "next/server";
import { commentStore } from "@/lib/in-memory-store";
import { ok, fail } from "@/lib/api";

export async function GET(req: NextRequest) {
  const status = req.nextUrl.searchParams.get("status") || "all";
  const items = commentStore.getAll({ status });
  return ok({ items });
}

export async function PATCH(req: NextRequest) {
  const { id, status } = await req.json();
  if (!id || !status) return fail("Missing id/status");
  const c = commentStore.update(id, { status });
  return ok(c);
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  commentStore.delete(id);
  return ok({ deleted: true });
}
