import type { College } from "@/types/college";
import type { Course } from "@/types/course";
import type { DataQuality } from "@/types/source";

export type CollegeSummary = Pick<
  College,
  | "id"
  | "name"
  | "slug"
  | "country"
  | "city"
  | "state_province"
  | "type"
  | "ranking_national"
  | "ranking_global"
  | "ranking_source"
  | "logo_url"
  | "scholarship_available"
  | "hostel_available"
  | "hostel_fee_annual_inr"
  | "data_quality"
  | "source_links"
  | "verification_summary"
>;

export type CourseSearchResult = {
  id: string;
  college: CollegeSummary;
  course: Course;
  matched_fields: string[];
  data_quality: DataQuality;
  source_count: number;
  fees_display: string;
  salary_display: string;
  placement_display: string;
};
