import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const title = String(body?.title || "").trim();
  const content = String(body?.body || "").trim();
  if (!title || title.length < 3) return NextResponse.json({ error: "Başlık gerekli." }, { status: 400 });
  if (!content || content.length < 3) return NextResponse.json({ error: "İçerik gerekli." }, { status: 400 });

  const p = await prisma.newsPost.create({ data: { title, body: content } });
  return NextResponse.json({ ok: true, id: p.id });
}
