import { NextRequest } from "next/server";

export function getAdminTokenFromRequest(req: NextRequest) {
  const cookie = req.cookies.get("admin_token")?.value;
  const header = req.headers.get("x-admin-token");
  return cookie || header || "";
}

export function isAdminTokenValid(token: string) {
  const expected = process.env.ADMIN_TOKEN || "";
  return expected.length >= 10 && token === expected;
}
