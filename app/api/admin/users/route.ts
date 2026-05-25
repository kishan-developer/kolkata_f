import { NextRequest } from "next/server";
import { userStore } from "@/lib/in-memory-store";
import { ok, fail, requirePermission } from "@/lib/api";

export async function GET(req: NextRequest) {
  const auth = await requirePermission(req, "users");
  if (auth instanceof Response) return auth;
  const items = userStore.getAll();
  return ok({ items });
}

export async function POST(req: NextRequest) {
  const auth = await requirePermission(req, "users");
  if (auth instanceof Response) return auth;
  const { name, email, password, role } = await req.json();
  if (!name || !email || !password) return fail("Missing fields");
  const exists = userStore.getByEmail(email);
  if (exists) return fail("User exists");
  const u = await userStore.create({ name, email, password, role });
  return ok({ id: u._id, name: u.name, email: u.email, role: u.role });
}
