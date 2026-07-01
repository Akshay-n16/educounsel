import type { Course } from "@/types/course";
import type { DataQuality, EvidenceSource } from "@/types/source";

export type Review = {
  author: string;
  program: string;
  rating: number;
  faculty: number;
  placement: number;
  campus: number;
  text: string;
};

export type College = {
  id: number;
  name: string;
  slug: string;
  country: string;
  city: string;
  state_province: string;
  type: string;
  ranking_national: number | null;
  ranking_global: number | null;
  ranking_source: string;
  established_year: number;
  campus_size_acres: number;
  total_students: number;
  international_students_pct: number;
  accreditation: string;
  website_url: string;
  logo_url: string;
  description: string;
  notable_alumni: string[];
  research_output_score: number;
  avg_placement_pct: number;
  median_salary_inr: number;
  highest_salary_inr: number;
  top_recruiters: string[];
  scholarship_available: boolean;
  hostel_available: boolean;
  hostel_fee_annual_inr: number;
  courses: Course[];
  reviews: Review[];
  data_quality: DataQuality;
  source_links: EvidenceSource[];
  verification_summary?: string;
};
