import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";

export async function GET() {
  const list = await prisma.neighborhood.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: { select: { users: true } }
    }
  });

  // Compute completed/active stats per neighborhood
  const result = await Promise.all(list.map(async (n) => {
    const [completed, active] = await Promise.all([
      prisma.user.count({ where: { neighborhoodId: n.id, isCompleted: true } }),
      prisma.user.count({ where: { neighborhoodId: n.id, isCompleted: true, isActive: true } }),
    ]);
    return { id: n.id, name: n.name, whatsappLink: n.whatsappLink || "", completed, active };
  }));

  return NextResponse.json(result);
}
