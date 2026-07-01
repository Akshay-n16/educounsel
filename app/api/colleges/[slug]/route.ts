import { NextResponse } from "next/server";
import { getCollegeBySlug } from "@/lib/sample-data";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const college = getCollegeBySlug(slug);
  if (!college) return NextResponse.json({ error: "College not found" }, { status: 404 });
  return NextResponse.json(college);
}
