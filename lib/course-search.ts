import { colleges } from "@/lib/sample-data";
import { formatInr } from "@/lib/format";
import type { Course } from "@/types/course";
import type { College } from "@/types/college";
import type { CourseSearchResult } from "@/types/search";
import type { DataQuality } from "@/types/source";

const qualityRank: Record<DataQuality, number> = {
  verified: 3,
  partial: 2,
  representative: 1,
};

export function courseSearchIndex(): CourseSearchResult[] {
  return colleges.flatMap((college) =>
    college.courses.map((course) => toCourseSearchResult(college, course))
  );
}

export function toCourseSearchResult(college: College, course: Course): CourseSearchResult {
  const dataQuality = qualityRank[course.data_quality] >= qualityRank[college.data_quality] ? course.data_quality : college.data_quality;

  return {
    id: `${college.id}-${course.id}`,
    college: {
      id: college.id,
      name: college.name,
      slug: college.slug,
      country: college.country,
      city: college.city,
      state_province: college.state_province,
      type: college.type,
      ranking_national: college.ranking_national,
      ranking_global: college.ranking_global,
      ranking_source: college.ranking_source,
      logo_url: college.logo_url,
      scholarship_available: college.scholarship_available,
      hostel_available: college.hostel_available,
      hostel_fee_annual_inr: college.hostel_fee_annual_inr,
      data_quality: college.data_quality,
      source_links: college.source_links,
      verification_summary: college.verification_summary,
    },
    course,
    matched_fields: [],
    data_quality: dataQuality,
    source_count: new Set([...college.source_links, ...course.source_links].map((source) => source.url)).size,
    fees_display: formatInr(course.fees_total_inr),
    salary_display: formatInr(course.median_package_inr || course.avg_package_inr),
    placement_display: `${course.placement_pct}%`,
  };
}

export function getCourseResult(collegeId: number, courseId: number) {
  return courseSearchIndex().find((result) => result.college.id === collegeId && result.course.id === courseId);
}

export function getCourseResultsByCollegeIds(ids: number[]) {
  return courseSearchIndex().filter((result) => ids.includes(result.college.id));
}
