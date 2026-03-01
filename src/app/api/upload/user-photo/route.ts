import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";
import path from "path";
import fs from "fs/promises";

export const runtime = "nodejs";

function safeExt(mime: string) {
  if (mime === "image/jpeg") return "jpg";
  if (mime === "image/png") return "png";
  if (mime === "image/webp") return "webp";
  return null;
}

export async function POST(req: Request) {
  const form = await req.formData();
  const userId = String(form.get("userId") || "");
  const file = form.get("file");
  const consent = String(form.get("photoConsent") || "") === "true";

  if (!userId) return NextResponse.json({ error: "userId yok" }, { status: 400 });
  if (!(file instanceof File)) return NextResponse.json({ error: "Dosya yok" }, { status: 400 });
  if (!consent) return NextResponse.json({ error: "Fotoğraf için açık rıza gerekli (opsiyonel)." }, { status: 400 });

  const ext = safeExt(file.type);
  if (!ext) return NextResponse.json({ error: "Sadece JPG/PNG/WEBP" }, { status: 400 });

  const maxBytes = 2 * 1024 * 1024;
  if (file.size > maxBytes) return NextResponse.json({ error: "Dosya çok büyük (max 2MB)" }, { status: 400 });

  const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true, photoPath: true } });
  if (!user) return NextResponse.json({ error: "Kullanıcı yok" }, { status: 404 });

  const baseDir = path.join(process.cwd(), "data", "uploads", "users");
  await fs.mkdir(baseDir, { recursive: true });

  if (user.photoPath) {
    try { await fs.unlink(user.photoPath); } catch {}
  }

  const filename = `${userId}.${ext}`;
  const filepath = path.join(baseDir, filename);

  const arrayBuffer = await file.arrayBuffer();
  await fs.writeFile(filepath, Buffer.from(arrayBuffer));

  await prisma.user.update({
    where: { id: userId },
    data: { photoConsent: true, photoPath: filepath, photoMime: file.type },
  });

  return NextResponse.json({ ok: true });
}
