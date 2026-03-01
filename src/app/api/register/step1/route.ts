import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";
import { normalizeTRPhone } from "@/src/lib/phone";
import { pruneRateLimitStore, rateLimit } from "@/src/lib/ratelimit";

export async function POST(req: Request) {
  pruneRateLimitStore();
  const rl = rateLimit(req, "register-step1", 30, 10 * 60 * 1000);
  if (!rl.ok) return NextResponse.json({ error: "Çok fazla deneme." }, { status: 429 });

  const body = await req.json().catch(() => null);
  const name = String(body?.name || "").trim();
  const phone = normalizeTRPhone(String(body?.phone || ""));
  const email = String(body?.email || "").trim() || null;
  const neighborhoodId = String(body?.neighborhoodId || "");
  const accepted = !!body?.accepted;
  const termsVersion = String(body?.termsVersion || "v1.0");

  if (!name || name.length < 3) return NextResponse.json({ error: "Ad soyad gerekli." }, { status: 400 });
  if (!phone) return NextResponse.json({ error: "Telefon geçersiz." }, { status: 400 });
  if (!neighborhoodId) return NextResponse.json({ error: "Mahalle seç." }, { status: 400 });
  if (!accepted) return NextResponse.json({ error: "Metin onayı gerekli." }, { status: 400 });

  // Upsert by phone
  const user = await prisma.user.upsert({
    where: { phone },
    update: {
      name,
      email,
      neighborhoodId,
      step1TermsAccepted: true,
      step1TermsVersion: termsVersion,
      step1TermsAcceptedAt: new Date(),
    },
    create: {
      name,
      phone,
      email,
      neighborhoodId,
      step1TermsAccepted: true,
      step1TermsVersion: termsVersion,
      step1TermsAcceptedAt: new Date(),
      isCompleted: false,
    }
  });

  return NextResponse.json({ ok: true, userId: user.id });
}
