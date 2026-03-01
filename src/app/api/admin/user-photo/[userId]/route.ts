import { prisma } from "@/src/lib/db";
import fs from "fs/promises";

export const runtime = "nodejs";

export async function GET(_: Request, { params }: { params: { userId: string } }) {
  const u = await prisma.user.findUnique({
    where: { id: params.userId },
    select: { photoPath: true, photoMime: true, photoConsent: true },
  });

  if (!u || !u.photoConsent || !u.photoPath || !u.photoMime) {
    return new Response("Not found", { status: 404 });
  }

  const buf = await fs.readFile(u.photoPath);
  return new Response(buf, {
    headers: {
      "Content-Type": u.photoMime,
      "Cache-Control": "private, no-store",
    },
  });
}
