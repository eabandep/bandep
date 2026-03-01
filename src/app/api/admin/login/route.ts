import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const token = String(body?.token || "");
  const expected = process.env.ADMIN_TOKEN || "";

  if (!expected || expected.length < 10) {
    return NextResponse.json({ error: "Sunucuda ADMIN_TOKEN ayarlı değil." }, { status: 500 });
  }
  if (token !== expected) {
    return NextResponse.json({ error: "Token yanlış." }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  // httpOnly cookie
  res.cookies.set("admin_token", token, { httpOnly: true, sameSite: "lax", path: "/" });
  return res;
}
