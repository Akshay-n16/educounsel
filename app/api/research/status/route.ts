import { NextResponse } from "next/server";
import { buildCountryResearchStatus } from "@/lib/country-research";

export async function GET() {
  const countries = buildCountryResearchStatus();
  const totals = countries.reduce(
    (acc, country) => {
      acc.colleges += country.totals.colleges;
      acc.courses += country.totals.courses;
      acc.sources += country.totals.source_count;
      acc.verified_colleges += country.college_quality.verified;
      acc.partial_colleges += country.college_quality.partial;
      acc.representative_colleges += country.college_quality.representative;
      acc.verified_courses += country.course_quality.verified;
      acc.partial_courses += country.course_quality.partial;
      acc.representative_courses += country.course_quality.representative;
      return acc;
    },
    {
      colleges: 0,
      courses: 0,
      sources: 0,
      verified_colleges: 0,
      partial_colleges: 0,
      representative_colleges: 0,
      verified_courses: 0,
      partial_courses: 0,
      representative_courses: 0,
    },
  );

  return NextResponse.json({ totals, countries });
}
