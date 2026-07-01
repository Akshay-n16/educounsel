import { NextResponse } from "next/server";
import { colleges } from "@/lib/sample-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const country = searchParams.get("country");
  const stream = searchParams.get("stream");
  const limit = Number(searchParams.get("limit") || 100);

  const data = colleges
    .filter((college) => !country || college.country === country)
    .filter((college) => !stream || college.courses.some((course) => course.stream === stream))
    .slice(0, limit);

  return NextResponse.json({ count: data.length, colleges: data, total_courses: data.reduce((sum, college) => sum + college.courses.length, 0) });
}
