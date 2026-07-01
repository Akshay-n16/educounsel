import { NextResponse } from "next/server";
import { getCollegeBySlug } from "@/lib/sample-data";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const college = getCollegeBySlug(slug);
  if (!college) return NextResponse.json({ error: "College not found" }, { status: 404 });
  return NextResponse.json({
    college: { id: college.id, name: college.name, slug: college.slug, data_quality: college.data_quality, source_links: college.source_links },
    count: college.courses.length,
    courses: college.courses,
  });
}
