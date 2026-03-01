import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/db";

export async function PATCH(req: Request) {
  const body = await req.json().catch(() => null);

  const announcement = typeof body?.announcement === "string" ? body.announcement : undefined;

  const emergencyMode = typeof body?.emergencyMode === "boolean" ? body.emergencyMode : undefined;
  const emergencyMessage = typeof body?.emergencyMessage === "string" ? body.emergencyMessage : undefined;

  const step1TermsText = typeof body?.step1TermsText === "string" ? body.step1TermsText : undefined;
  const step1TermsVersion = typeof body?.step1TermsVersion === "string" ? body.step1TermsVersion : undefined;

  const step2TermsText = typeof body?.step2TermsText === "string" ? body.step2TermsText : undefined;
  const step2TermsVersion = typeof body?.step2TermsVersion === "string" ? body.step2TermsVersion : undefined;

  const data: any = {};
  if (announcement !== undefined) data.announcement = announcement;

  if (emergencyMode !== undefined) data.emergencyMode = emergencyMode;
  if (emergencyMessage !== undefined) data.emergencyMessage = emergencyMessage;
  if (emergencyMode !== undefined || emergencyMessage !== undefined) data.emergencyUpdatedAt = new Date();

  if (step1TermsText !== undefined) data.step1TermsText = step1TermsText;
  if (step1TermsVersion !== undefined) data.step1TermsVersion = step1TermsVersion;
  if (step1TermsText !== undefined || step1TermsVersion !== undefined) data.step1TermsEffectiveAt = new Date();

  if (step2TermsText !== undefined) data.step2TermsText = step2TermsText;
  if (step2TermsVersion !== undefined) data.step2TermsVersion = step2TermsVersion;
  if (step2TermsText !== undefined || step2TermsVersion !== undefined) data.step2TermsEffectiveAt = new Date();

  const s = await prisma.siteSetting.upsert({
    where: { id: "default" },
    update: data,
    create: { id: "default", ...data },
  });

  return NextResponse.json({
    announcement: s.announcement || "",
    step1TermsText: s.step1TermsText || "",
    step1TermsVersion: s.step1TermsVersion || "v1.0",
    step2TermsText: s.step2TermsText || "",
    step2TermsVersion: s.step2TermsVersion || "v1.0",
    emergencyMode: !!s.emergencyMode,
    emergencyMessage: s.emergencyMessage || "",
    emergencyUpdatedAt: s.emergencyUpdatedAt || null,
  });
}
