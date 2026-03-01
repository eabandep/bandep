import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";
import { pruneRateLimitStore, rateLimit } from "@/src/lib/ratelimit";

export async function POST(req: Request) {
  pruneRateLimitStore();
  const rl = rateLimit(req, "emergency-report", 20, 10 * 60 * 1000);
  if (!rl.ok) return NextResponse.json({ error: "Çok fazla deneme." }, { status: 429 });

  const body = await req.json().catch(() => null);
  const userId = String(body?.userId || "");
  const status = String(body?.status || "");
  const note = typeof body?.note === "string" ? body.note.slice(0, 300) : null;

  // simple bot controls
  const website = String(body?.website || "");
  const startedAtMs = Number(body?.startedAtMs || 0);
  if (website) return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  if (startedAtMs && Date.now() - startedAtMs < 1200) return NextResponse.json({ error: "Çok hızlı gönderim." }, { status: 400 });

  if (!userId) return NextResponse.json({ error: "userId gerekli." }, { status: 400 });
  if (!["ok","need_help","helping"].includes(status)) return NextResponse.json({ error: "Durum geçersiz." }, { status: 400 });

  const u = await prisma.user.findUnique({ where: { id: userId }, select: { id: true } });
  if (!u) return NextResponse.json({ error: "Kullanıcı bulunamadı." }, { status: 404 });

  const lat = typeof body?.lat === "number" ? body.lat : null;
  const lng = typeof body?.lng === "number" ? body.lng : null;

  await prisma.emergencyReport.create({
    data: { userId, status, lat, lng, note }
  });

  return NextResponse.json({ ok: true });
}
