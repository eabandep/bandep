import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";
import { normalizeTRPhone } from "@/src/lib/phone";
import { pruneRateLimitStore, rateLimit } from "@/src/lib/ratelimit";

export async function POST(req: Request) {
  pruneRateLimitStore();
  const rl = rateLimit(req, "user-lookup", 20, 10 * 60 * 1000);
  if (!rl.ok) return NextResponse.json({ error: "Çok fazla deneme." }, { status: 429 });

  const body = await req.json().catch(() => null);
  const phone = normalizeTRPhone(String(body?.phone || ""));
  if (!phone) return NextResponse.json({ error: "Geçersiz telefon" }, { status: 400 });

  const u = await prisma.user.findUnique({
    where: { phone },
    select: { id: true, name: true, neighborhood: { select: { name: true } } },
  });

  if (!u) return NextResponse.json({ error: "Kayıt bulunamadı" }, { status: 404 });

  return NextResponse.json({ userId: u.id, name: u.name, neighborhood: u.neighborhood?.name || "" });
}
