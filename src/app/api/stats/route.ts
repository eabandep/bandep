import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";

export async function GET() {
  const [totalUsers, completedUsers, activeUsers] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { isCompleted: true } }),
    prisma.user.count({ where: { isCompleted: true, isActive: true } }),
  ]);
  return NextResponse.json({ totalUsers, completedUsers, activeUsers });
}
