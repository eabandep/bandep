import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";

export async function GET() {
  const list = await prisma.newsPost.findMany({ orderBy: { publishedAt: "desc" }, take: 50 });
  return NextResponse.json(list);
}
