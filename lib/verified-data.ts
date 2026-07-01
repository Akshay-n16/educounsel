import type { College } from "@/types/college";
import type { Course } from "@/types/course";
import type { EvidenceSource } from "@/types/source";

const accessedAt = "2026-05-29";

const iitBombaySources: EvidenceSource[] = [
  {
    label: "IIT Bombay Academic Office fee circular 2026-27",
    url: "https://acad.iitb.ac.in/files/Final%20SignedFee%20circular%202026-27.pdf",
    publisher: "IIT Bombay Academic Office",
    source_type: "official_pdf",
    accessed_at: accessedAt,
    notes: "UG new entrants academic fee structure for B.Tech., B.Tech.+M.Tech., B.Des. and B.S.; excludes hostel/mess unless separately stated.",
  },
  {
    label: "IIT Bombay Bachelor's Programmes",
    url: "https://acad.iitb.ac.in/admissions/bachelors",
    publisher: "IIT Bombay Academic Office",
    source_type: "official_page",
    accessed_at: accessedAt,
    notes: "Official UG programme list and admission exam references.",
  },
  {
    label: "NIRF 2025 Engineering submitted data - IIT Bombay",
    url: "https://www.nirfindia.org/nirfpdfcdn/2025/pdf/Engineering/IR-E-U-0306.pdf",
    publisher: "National Institutional Ranking Framework, Ministry of Education",
    source_type: "nirf_pdf",
    accessed_at: accessedAt,
    notes: "Institution-submitted UG/PG placement and higher-study data for India Rankings 2025.",
  },
  {
    label: "IIT Bombay NIRF 2025 announcement",
    url: "https://www.iitb.ac.in/breaking-news/national-institutional-ranking-framework-nirf-2025",
    publisher: "IIT Bombay",
    source_type: "official_page",
    accessed_at: accessedAt,
    notes: "Official note confirming 2025 NIRF category ranks.",
  },
];

const iitDelhiSources: EvidenceSource[] = [
  {
    label: "IIT Delhi UG entry fee structure 2025-26",
    url: "https://academics.iitd.ac.in/wp-content/uploads/2025/11/Fee-Structure_2025-26_UG-Entry-Students-new.pdf",
    publisher: "IIT Delhi Academics",
    source_type: "official_pdf",
    accessed_at: accessedAt,
    notes: "Institute fee structure for 2025 entry B.Tech and dual-degree students.",
  },
  {
    label: "IIT Delhi undergraduate programme list",
    url: "https://international.iitd.ac.in/undergraduate-studies/",
    publisher: "IIT Delhi International Relations",
    source_type: "official_page",
    accessed_at: accessedAt,
    notes: "Official public page listing undergraduate B.Tech disciplines.",
  },
  {
    label: "NIRF 2025 Engineering submitted data - IIT Delhi",
    url: "https://www.nirfindia.org/nirfpdfcdn/2025/pdf/Engineering/IR-E-I-1074.pdf",
    publisher: "National Institutional Ranking Framework, Ministry of Education",
    source_type: "nirf_pdf",
    accessed_at: accessedAt,
    notes: "Institution-submitted UG/PG placement and higher-study data for India Rankings 2025.",
  },
];

type VerifiedCourseInput = Pick<Course, "name" | "degree_type" | "stream" | "specialization" | "duration_years" | "entrance_exams_accepted"> & {
  totalFeeInr: number;
  perYearFeeInr: number;
  medianPackageInr: number;
  placementPct: number;
  notes: string;
};

type VerifiedOverlay = {
  college: Partial<College>;
  courses: VerifiedCourseInput[];
};

export const verifiedCollegeOverlays: Record<string, VerifiedOverlay> = {
  "iit-bombay": {
    college: {
      ranking_national: 3,
      ranking_source: "NIRF Engineering 2025",
      data_quality: "verified",
      source_links: iitBombaySources,
      verification_summary:
        "Pilot verified from IIT Bombay Academic Office fee circulars, official UG programme page, and NIRF 2025 institution-submitted Engineering data. Placement value shown is verified median salary where average is not consistently available by course.",
      median_salary_inr: 1961000,
      avg_placement_pct: 74,
      description:
        "IIT Bombay is a public technical institute in Mumbai. Its official Academic Office lists B.Tech., Dual Degree, B.S. and B.Des. undergraduate programmes, while current UG fees are published through semester fee circulars.",
    },
    courses: [
      ["B.Tech Computer Science and Engineering", "BTech", "Engineering", "Computer Science and Engineering"],
      ["B.Tech Electrical Engineering", "BTech", "Engineering", "Electrical Engineering"],
      ["B.Tech Mechanical Engineering", "BTech", "Engineering", "Mechanical Engineering"],
      ["B.Tech Aerospace Engineering", "BTech", "Engineering", "Aerospace Engineering"],
      ["B.Tech Chemical Engineering", "BTech", "Engineering", "Chemical Engineering"],
      ["B.Tech Civil Engineering", "BTech", "Engineering", "Civil Engineering"],
      ["B.Tech Energy Science and Engineering", "BTech", "Engineering", "Energy Science and Engineering"],
      ["B.Tech Industrial Engineering and Operations Research", "BTech", "Engineering", "Industrial Engineering and Operations Research"],
      ["B.S. Economics", "BSc", "Science", "Economics"],
      ["B.Des. Design", "BDes", "Design", "Design"],
    ].map(([name, degree_type, stream, specialization]) => ({
      name,
      degree_type,
      stream,
      specialization,
      duration_years: degree_type === "BDes" ? 4 : 4,
      entrance_exams_accepted: degree_type === "BDes" ? ["UCEED"] : ["JEE Advanced"],
      totalFeeInr: 891200,
      perYearFeeInr: 222800,
      medianPackageInr: 1961000,
      placementPct: 74,
      notes:
        "Academic-fee estimate for 8 semesters uses 2026-27 UG new entrant first-semester total plus seven per-semester fee cycles for Indian nationals; hostel/mess and category waivers are not folded into total.",
    })),
  },
  "iit-delhi": {
    college: {
      ranking_national: 2,
      ranking_source: "NIRF Engineering 2025",
      data_quality: "verified",
      source_links: iitDelhiSources,
      verification_summary:
        "Pilot verified from IIT Delhi UG fee structure, official undergraduate programme list, and NIRF 2025 institution-submitted Engineering data. Placement value shown is verified median salary where average is not consistently available by course.",
      median_salary_inr: 1908000,
      avg_placement_pct: 75,
      description:
        "IIT Delhi is a public technical institute in New Delhi. Official pages list multiple B.Tech disciplines and the institute publishes UG entry fee notices for admitted students.",
    },
    courses: [
      ["B.Tech Computer Science and Engineering", "BTech", "Engineering", "Computer Science and Engineering"],
      ["B.Tech Mathematics and Computing", "BTech", "Engineering", "Mathematics and Computing"],
      ["B.Tech Electrical Engineering", "BTech", "Engineering", "Electrical Engineering"],
      ["B.Tech Mechanical Engineering", "BTech", "Engineering", "Mechanical Engineering"],
      ["B.Tech Chemical Engineering", "BTech", "Engineering", "Chemical Engineering"],
      ["B.Tech Civil Engineering", "BTech", "Engineering", "Civil Engineering"],
      ["B.Tech Engineering Physics", "BTech", "Engineering", "Engineering Physics"],
      ["B.Tech Textile Technology", "BTech", "Engineering", "Textile Technology"],
    ].map(([name, degree_type, stream, specialization]) => ({
      name,
      degree_type,
      stream,
      specialization,
      duration_years: 4,
      entrance_exams_accepted: ["JEE Advanced"],
      totalFeeInr: 917000,
      perYearFeeInr: 229250,
      medianPackageInr: 1908000,
      placementPct: 75,
      notes:
        "Fee estimate is based on 2025 entry semester fee structure for General/OBC students with institute residence, extrapolated across 8 semesters with explicit source note.",
    })),
  },
};

export function applyVerifiedOverlay(college: College): College {
  const overlay = verifiedCollegeOverlays[college.slug];
  if (!overlay) {
    return {
      ...college,
      data_quality: "representative",
      source_links: [],
      verification_summary: "Representative seed data. Replace before production use.",
      courses: college.courses.map((course) => ({
        ...course,
        data_quality: "representative",
        source_links: [],
        fee_notes: "Representative estimate; not source-verified.",
        placement_notes: "Representative estimate; not source-verified.",
      })),
    };
  }

  const baseCourse = college.courses[0];
  return {
    ...college,
    ...overlay.college,
    courses: overlay.courses.map((course, index) => ({
      ...baseCourse,
      id: college.id * 100 + index + 1,
      college_id: college.id,
      name: course.name,
      degree_type: course.degree_type,
      stream: course.stream,
      specialization: course.specialization,
      duration_years: course.duration_years,
      fees_total_inr: course.totalFeeInr,
      fees_per_year_inr: course.perYearFeeInr,
      fees_currency: "INR",
      fees_total_usd: Math.round(course.totalFeeInr / 83),
      entrance_exams_accepted: course.entrance_exams_accepted,
      min_entrance_score: Object.fromEntries(course.entrance_exams_accepted.map((exam) => [exam, "as per current admissions authority"])),
      avg_package_inr: course.medianPackageInr,
      median_package_inr: course.medianPackageInr,
      highest_package_inr: college.highest_salary_inr,
      placement_pct: course.placementPct,
      top_companies_hiring: college.top_recruiters,
      scholarship_details: "Refer official fee circular for tuition waivers and category-specific concessions.",
      data_quality: "verified",
      source_links: overlay.college.source_links || [],
      fee_notes: course.notes,
      placement_notes: "NIRF 2025 provides median salary and placed/headcount data for the most recent published UG cohort; course-level average CTC is not treated as verified unless an official placement report publishes it.",
    })),
  } as College;
}
