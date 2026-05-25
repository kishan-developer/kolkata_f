import { NextRequest, NextResponse } from "next/server";
import { signSession, setAuthCookie, type Role } from "@/lib/auth";

// No-backend login: hardcoded credentials, no database lookup.
const ADMIN_EMAIL = "admin@mediafleetblue.com";
const ADMIN_PASSWORD = "admin123";
const ADMIN_NAME = "Admin";
const ADMIN_ROLE: Role = "super_admin";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json({ ok: false, error: "Missing credentials" }, { status: 400 });
    }
    if (email.toLowerCase() !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      return NextResponse.json({ ok: false, error: "Invalid credentials" }, { status: 401 });
    }

    const token = await signSession({
      uid: "local-admin",
      email: ADMIN_EMAIL,
      name: ADMIN_NAME,
      role: ADMIN_ROLE,
    });
    const res = NextResponse.json({
      ok: true,
      data: { name: ADMIN_NAME, email: ADMIN_EMAIL, role: ADMIN_ROLE },
    });
    return setAuthCookie(res, token);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false, error: "Login failed" }, { status: 500 });
  }
}
