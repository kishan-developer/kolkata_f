import { NextRequest } from "next/server";
import { notificationStore } from "@/lib/in-memory-store";
import { ok } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  let items = notificationStore.getAll();
  if (user) {
    items = items.filter((n) => !n.user || n.user === user.uid);
  }
  const unread = items.filter((n) => !n.read).length;
  return ok({ items: items.slice(0, 50), unread });
}

export async function PATCH(req: NextRequest) {
  const { id, markAll } = await req.json();
  if (markAll) {
    notificationStore.markAllRead();
  } else if (id) {
    notificationStore.update(id, { read: true });
  }
  return ok({ ok: true });
}
