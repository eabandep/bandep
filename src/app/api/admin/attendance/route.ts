import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const neighborhoodId = searchParams.get("neighborhoodId") || undefined;

  const users = await prisma.user.findMany({
    where: {
      isCompleted: true,
      ...(neighborhoodId ? { neighborhoodId } : {}),
    },
    select: {
      id: true,
      name: true,
      phone: true,
      isActive: true,
      neighborhood: { select: { name: true } },
    },
    orderBy: { name: "asc" },
    take: 1000,
  });

  return NextResponse.json(users);
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const userId = String(body?.userId || "");
  const status = String(body?.status || "PRESENT");
  const note = typeof body?.note === "string" ? body.note.slice(0, 200) : null;

  if (!userId) return NextResponse.json({ error: "userId yok" }, { status: 400 });

  await prisma.attendance.create({ data: { userId, status, note } });
  return NextResponse.json({ ok: true });
}
