import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim();

  const where: any = { isCompleted: true };
  if (q) {
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { phone: { contains: q } },
      { email: { contains: q, mode: "insensitive" } },
      { neighborhood: { name: { contains: q, mode: "insensitive" } } },
    ];
  }

  const users = await prisma.user.findMany({
    where,
    orderBy: { name: "asc" },
    take: 500,
    select: {
      id: true, name: true, phone: true, email: true, role: true, isActive: true,
      photoConsent: true, photoPath: true,
      neighborhood: { select: { name: true } },
    }
  });

  return NextResponse.json(users.map(u => ({
    id: u.id,
    name: u.name,
    phone: u.phone,
    email: u.email,
    role: u.role,
    isActive: u.isActive,
    neighborhood: u.neighborhood,
    hasPhoto: !!(u.photoConsent && u.photoPath),
  })));
}
