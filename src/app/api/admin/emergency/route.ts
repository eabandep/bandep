import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";

export async function GET() {
  const list = await prisma.emergencyReport.findMany({
    orderBy: [{ status: "asc" }, { createdAt: "desc" }],
    take: 500,
    include: { user: { include: { neighborhood: true } } },
  });

  // Ensure need_help is on top
  const priority = (s: string) => (s === "need_help" ? 0 : s === "helping" ? 1 : 2);
  list.sort((a, b) => priority(a.status) - priority(b.status) || (b.createdAt.getTime() - a.createdAt.getTime()));

  return NextResponse.json(list);
}
