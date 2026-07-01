import Fuse from "fuse.js";
import { NextResponse } from "next/server";
import { courseSearchIndex } from "@/lib/course-search";

const results = courseSearchIndex();
const fuse = new Fuse(results, {
  keys: ["college.name", "college.city", "college.country", "college.type", "course.name", "course.specialization", "course.stream", "course.degree_type"],
  threshold: 0.35,
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || "";
  const country = searchParams.get("country");
  const stream = searchParams.get("stream");
  const degree = searchParams.get("degree");
  const quality = searchParams.get("quality");
  const data = (q ? fuse.search(q).map((result) => result.item) : results)
    .filter((item) => !country || item.college.country === country)
    .filter((item) => !stream || item.course.stream === stream)
    .filter((item) => !degree || item.course.degree_type === degree)
    .filter((item) => !quality || item.data_quality === quality);

  return NextResponse.json({ count: data.length, results: data.slice(0, 100) });
}
