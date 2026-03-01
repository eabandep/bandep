import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";

export async function GET() {
  const s = await prisma.siteSetting.findUnique({ where: { id: "default" } });
  return NextResponse.json({
    announcement: s?.announcement || "",
    step1TermsText: s?.step1TermsText || "",
    step1TermsVersion: s?.step1TermsVersion || "v1.0",
    step2TermsText: s?.step2TermsText || "",
    step2TermsVersion: s?.step2TermsVersion || "v1.0",
    emergencyMode: !!s?.emergencyMode,
    emergencyMessage: s?.emergencyMessage || "",
    emergencyUpdatedAt: s?.emergencyUpdatedAt || null,
  });
}
