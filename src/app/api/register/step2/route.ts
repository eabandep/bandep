import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";
import { pruneRateLimitStore, rateLimit } from "@/src/lib/ratelimit";

export async function POST(req: Request) {
  pruneRateLimitStore();
  const rl = rateLimit(req, "register-step2", 30, 10 * 60 * 1000);
  if (!rl.ok) return NextResponse.json({ error: "Çok fazla deneme." }, { status: 429 });

  const body = await req.json().catch(() => null);
  const userId = String(body?.userId || "");
  const role = String(body?.role || "").trim() || "Gönüllü";
  const isActive = typeof body?.isActive === "boolean" ? body.isActive : true;
  const accepted = !!body?.accepted;
  const termsVersion = String(body?.termsVersion || "v1.0");

  if (!userId) return NextResponse.json({ error: "userId gerekli." }, { status: 400 });
  if (!accepted) return NextResponse.json({ error: "Metin onayı gerekli." }, { status: 400 });

  const u = await prisma.user.findUnique({ where: { id: userId } });
  if (!u) return NextResponse.json({ error: "Kullanıcı bulunamadı." }, { status: 404 });
  if (!u.step1TermsAccepted) return NextResponse.json({ error: "Ön kayıt onayı gerekli." }, { status: 400 });

  await prisma.user.update({
    where: { id: userId },
    data: {
      role,
      isActive,
      isCompleted: true,
      step2TermsAccepted: true,
      step2TermsVersion: termsVersion,
      step2TermsAcceptedAt: new Date(),
    }
  });

  return NextResponse.json({ ok: true });
}
