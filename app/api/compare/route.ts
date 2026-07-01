import { NextResponse } from "next/server";
import { getCollegesByIds } from "@/lib/sample-data";
import { formatInr } from "@/lib/format";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ids = (searchParams.get("ids") || "").split(",").map(Number).filter(Boolean).slice(0, 3);
  const colleges = getCollegesByIds(ids);
  const best = [...colleges].sort((a, b) => {
    const aScore = a.avg_placement_pct * 2 + a.courses[0].median_package_inr / 100000 - a.courses[0].fees_total_inr / 1000000;
    const bScore = b.avg_placement_pct * 2 + b.courses[0].median_package_inr / 100000 - b.courses[0].fees_total_inr / 1000000;
    return bScore - aScore;
  })[0];
  return NextResponse.json({
    colleges,
    advice: best
      ? `${best.name} looks strongest among these indexed defaults because it balances ${best.avg_placement_pct}% placement with ${formatInr(best.courses[0].median_package_inr)} median salary and a manageable fee profile. Check the data-quality badge and source count before treating any partial or representative values as decision-grade.`
      : "Add two or three colleges to get comparison guidance.",
  });
}
