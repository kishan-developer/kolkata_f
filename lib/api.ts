import { NextRequest, NextResponse } from "next/server";
import { getSessionFromRequest, type AuthPayload } from "./auth";
import { can } from "./permissions";

export function ok<T>(data: T, init?: ResponseInit) {
  return NextResponse.json({ ok: true, data }, init);
}

export function fail(message: string, status = 400) {
  return NextResponse.json({ ok: false, error: message }, { status });
}

export async function requireAuth(req: NextRequest): Promise<AuthPayload | NextResponse> {
  const session = await getSessionFromRequest(req);
  if (!session) return fail("Unauthorized", 401);
  return session;
}

export async function requirePermission(req: NextRequest, module: string) {
  const session = await requireAuth(req);
  if (session instanceof NextResponse) return session;
  if (!can(session.role, module)) return fail("Forbidden", 403);
  return session;
}
