import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");
  const prisma = getPrisma();

  if (!userId || !prisma) return NextResponse.json({ shortlists: [] });

  const shortlists = await prisma.shortlist.findMany({ where: { user_id: userId }, include: { college: true, course: true } });
  return NextResponse.json({ shortlists });
}

export async function POST(request: Request) {
  const body = await request.json();
  const prisma = getPrisma();

  if (!prisma || !body.userId) {
    return NextResponse.json({ saved: false, reason: "Auth or database not connected; use local shortlist storage." });
  }

  const shortlist = await prisma.shortlist.upsert({
    where: { user_id_course_id: { user_id: body.userId, course_id: body.courseId } },
    update: { notes: body.notes },
    create: { user_id: body.userId, course_id: body.courseId, college_id: body.collegeId, notes: body.notes },
  });

  return NextResponse.json({ saved: true, shortlist });
}
