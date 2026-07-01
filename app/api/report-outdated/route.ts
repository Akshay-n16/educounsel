import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/db";

export async function POST(request: Request) {
  const body = await request.json();
  const prisma = getPrisma();

  if (prisma && body.collegeId) {
    await prisma.outdatedReport.create({
      data: { college_id: body.collegeId, email: body.email || null, message: body.message || null },
    });
  }

  console.log("Outdated report", body);
  return NextResponse.json({ ok: true });
}
