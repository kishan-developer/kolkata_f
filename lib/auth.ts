import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "mfb_admin_token";
const ALG = "HS256";

function getSecret() {
  const s = process.env.JWT_SECRET || "dev-insecure-secret-change-me";
  return new TextEncoder().encode(s);
}

export type Role =
  | "super_admin"
  | "content_manager"
  | "blog_editor"
  | "marketing_analyst"
  | "course_manager";

export interface AuthPayload extends JWTPayload {
  uid: string;
  email: string;
  name: string;
  role: Role;
}

export async function signSession(payload: Omit<AuthPayload, "iat" | "exp">) {
  return await new SignJWT(payload as JWTPayload)
    .setProtectedHeader({ alg: ALG })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecret());
}

export async function verifySession(token: string): Promise<AuthPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret(), { algorithms: [ALG] });
    return payload as AuthPayload;
  } catch {
    return null;
  }
}

export async function getCookieToken() {
  const c = await cookies();
  return c.get(COOKIE_NAME)?.value;
}

export async function setAuthCookie(res: NextResponse, token: string) {
  res.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}

export async function clearAuthCookie(res: NextResponse) {
  res.cookies.set(COOKIE_NAME, "", { path: "/", maxAge: 0 });
  return res;
}

export async function getSessionFromRequest(req: NextRequest) {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySession(token);
}

export async function getCurrentUser(): Promise<AuthPayload | null> {
  const token = await getCookieToken();
  if (!token) return null;
  return verifySession(token);
}

export const AUTH_COOKIE = COOKIE_NAME;
