import { colleges } from "@/lib/sample-data";
import type { DataQuality, EvidenceSource } from "@/types/source";

export type ResearchCategory =
  | "programmes"
  | "fees"
  | "admissions"
  | "placements"
  | "rankings"
  | "student_outcomes"
  | "scholarships"
  | "visa_international"
  | "accreditation";

export type CountryResearchSource = {
  category: ResearchCategory;
  label: string;
  publisher: string;
  url: string;
  source_type: EvidenceSource["source_type"];
  field_coverage: string[];
  notes: string;
};

export type CountryResearchProfile = {
  country: string;
  sourcePriority: string[];
  officialSources: CountryResearchSource[];
  requiredEvidence: Record<ResearchCategory, string[]>;
  queryTemplates: string[];
  verificationRules: string[];
};

const baseRequiredEvidence: Record<ResearchCategory, string[]> = {
  programmes: ["official programme page", "current admissions brochure", "department course page"],
  fees: ["official fee page or circular", "tuition fee schedule", "hostel/living-cost page when available"],
  admissions: ["eligibility page", "entrance exam or application requirement page", "deadline page"],
  placements: ["official placement report", "career outcomes page", "NIRF/official submitted data where available"],
  rankings: ["official ranking or government source", "ranking year and category", "rank source URL"],
  student_outcomes: ["graduate employment or earnings source", "completion/retention data where available", "sample-size notes"],
  scholarships: ["official scholarship page", "financial aid page", "external-government scholarship page"],
  visa_international: ["official international office page", "visa or study permit guide", "international tuition rules"],
  accreditation: ["official accreditation page", "government/register entry", "statutory status source"],
};

export const countryResearchProfiles: CountryResearchProfile[] = [
  {
    country: "India",
    sourcePriority: ["official college pages/PDFs", "official fee circulars", "NIRF submitted-data PDFs", "statutory councils", "rankings as fallback"],
    officialSources: [
      {
        category: "placements",
        label: "NIRF institution submitted data",
        publisher: "Ministry of Education, Government of India",
        url: "https://www.nirfindia.org/",
        source_type: "nirf_pdf",
        field_coverage: ["student strength", "graduation outcomes", "median salary", "higher studies", "ranking category"],
        notes: "Use submitted-data PDFs for median salary and graduation outcomes; do not relabel median as average package.",
      },
      {
        category: "accreditation",
        label: "NAAC accredited institutions",
        publisher: "National Assessment and Accreditation Council",
        url: "https://assessmentonline.naac.gov.in/public/index.php/hei_dashboard",
        source_type: "official_page",
        field_coverage: ["accreditation grade", "cycle", "validity"],
        notes: "Use for NAAC grade and accreditation validity when applicable.",
      },
      {
        category: "admissions",
        label: "JoSAA admissions",
        publisher: "Joint Seat Allocation Authority",
        url: "https://josaa.nic.in/",
        source_type: "official_page",
        field_coverage: ["IIT/NIT/IIIT programmes", "seat matrix", "opening and closing ranks"],
        notes: "Best official source for IIT/NIT engineering programme availability and rank cutoffs.",
      },
    ],
    requiredEvidence: baseRequiredEvidence,
    queryTemplates: [
      "{college} official fee structure current academic year PDF",
      "{college} official placement report median salary latest PDF",
      "{college} official courses programmes admissions brochure",
      "{college} NIRF submitted data PDF placement median salary",
    ],
    verificationRules: [
      "Prefer current academic-year fee circulars over old brochures.",
      "Keep median salary separate from average package.",
      "For Indian engineering and management schools, attach NIRF PDFs whenever available.",
    ],
  },
  {
    country: "Singapore",
    sourcePriority: ["MOE/data.gov.sg GES", "autonomous university pages", "official fee pages", "SkillsFuture PEI GES", "institution brochures"],
    officialSources: [
      {
        category: "placements",
        label: "Graduate Employment Survey - autonomous universities",
        publisher: "Ministry of Education / data.gov.sg",
        url: "https://data.gov.sg/collections/415/view",
        source_type: "official_page",
        field_coverage: ["degree", "employment rate", "gross monthly mean salary", "gross monthly median salary", "salary percentiles"],
        notes: "Best official course-level employment source for NUS, NTU, SMU, SUTD, SIT, and SUSS.",
      },
      {
        category: "placements",
        label: "Private Education Institution Graduate Employment Survey",
        publisher: "SkillsFuture Singapore",
        url: "https://www.ssg.gov.sg/resources/pei/pei-ges/private-education-institution-graduate-employment-survey-2023-2024",
        source_type: "official_page",
        field_coverage: ["PEI employment rate", "full-time employment rate", "median gross monthly salary"],
        notes: "Use for private/external degree providers in Singapore when autonomous-university GES is not applicable.",
      },
    ],
    requiredEvidence: baseRequiredEvidence,
    queryTemplates: [
      "{college} undergraduate programmes official Singapore",
      "{college} tuition fees international students official",
      "{college} graduate employment survey median salary degree",
      "{college} admissions requirements deadlines official",
    ],
    verificationRules: [
      "Use Singapore dollar salary and fee sources first, then convert for display.",
      "Separate autonomous university GES data from private education institution GES data.",
      "Course salary values should name gross monthly median/mean when sourced from GES.",
    ],
  },
  {
    country: "USA",
    sourcePriority: ["College Scorecard/IPEDS", "official university pages", "Common Data Set", "department pages", "rankings as fallback"],
    officialSources: [
      {
        category: "student_outcomes",
        label: "College Scorecard API",
        publisher: "U.S. Department of Education",
        url: "https://collegescorecard.ed.gov/data/api/",
        source_type: "official_page",
        field_coverage: ["institution cost", "tuition", "completion", "field-of-study earnings", "admission rate", "student debt"],
        notes: "Use institution-level and field-of-study endpoints where available.",
      },
      {
        category: "admissions",
        label: "IPEDS / College Navigator",
        publisher: "National Center for Education Statistics",
        url: "https://nces.ed.gov/collegenavigator/",
        source_type: "official_page",
        field_coverage: ["programmes", "tuition", "enrollment", "graduation rates", "admissions"],
        notes: "Use as official federal dataset and cross-check for institutional facts.",
      },
    ],
    requiredEvidence: baseRequiredEvidence,
    queryTemplates: [
      "{college} official undergraduate programs tuition international students",
      "{college} Common Data Set tuition admissions",
      "{college} College Scorecard field of study earnings",
      "{college} official graduate outcomes career report",
    ],
    verificationRules: [
      "Prefer College Scorecard/IPEDS for federal cost/outcome fields.",
      "Use official programme pages for major lists because federal field names are broad.",
      "Mark placement as outcomes/earnings unless the institution publishes placement reports.",
    ],
  },
  {
    country: "UK",
    sourcePriority: ["Discover Uni", "UCAS", "official provider pages", "HESA/Graduate Outcomes", "international fee pages"],
    officialSources: [
      {
        category: "student_outcomes",
        label: "Discover Uni official course data",
        publisher: "Office for Students and UK higher education funders/regulators",
        url: "https://www.discoveruni.gov.uk/about-our-data/",
        source_type: "official_page",
        field_coverage: ["course data", "student satisfaction", "continuation", "Graduate Outcomes", "LEO earnings", "UCAS tariff"],
        notes: "Use course pages for UK official course/outcome data and preserve survey-year/sample-size caveats.",
      },
      {
        category: "admissions",
        label: "UCAS course search",
        publisher: "UCAS",
        url: "https://www.ucas.com/",
        source_type: "official_page",
        field_coverage: ["application route", "entry requirements", "course options", "deadlines"],
        notes: "Use for undergraduate admissions route and entry requirements.",
      },
    ],
    requiredEvidence: baseRequiredEvidence,
    queryTemplates: [
      "{college} Discover Uni course outcomes fees",
      "{college} UCAS entry requirements {course}",
      "{college} international tuition fees undergraduate official",
      "{college} official courses programmes departments",
    ],
    verificationRules: [
      "Label Graduate Outcomes as 15-month survey outcomes.",
      "Do not treat LEO broad subject earnings as exact course salary.",
      "Separate home and international fees.",
    ],
  },
  {
    country: "Canada",
    sourcePriority: ["Statistics Canada", "provincial data", "official university pages", "Common University Data Ontario where applicable", "institution outcomes reports"],
    officialSources: [
      {
        category: "fees",
        label: "Tuition and Living Accommodation Costs survey",
        publisher: "Statistics Canada",
        url: "https://www23.statcan.gc.ca/imdb/p2SV.pl?Function=getSurvey&SDDS=3123",
        source_type: "official_page",
        field_coverage: ["tuition", "compulsory fees", "living accommodation", "field of study", "domestic/international"],
        notes: "Use for national/provincial fee context; official university pages are still needed for specific programmes.",
      },
      {
        category: "student_outcomes",
        label: "National Graduates Survey",
        publisher: "Statistics Canada",
        url: "https://www.statcan.gc.ca/",
        source_type: "official_page",
        field_coverage: ["graduate employment", "education-labour market outcomes"],
        notes: "Use as national/provincial outcomes context; course-specific outcomes often require institution pages.",
      },
    ],
    requiredEvidence: baseRequiredEvidence,
    queryTemplates: [
      "{college} official programs tuition international students Canada",
      "{college} undergraduate calendar admission requirements",
      "{college} co-op employment report graduate outcomes official",
      "{college} scholarships international students official",
    ],
    verificationRules: [
      "Use official university calendars for programme requirements.",
      "Treat national/provincial fee/outcome datasets as contextual unless institution-specific.",
      "Separate co-op employment statistics from graduate placement statistics.",
    ],
  },
  {
    country: "Australia",
    sourcePriority: ["TEQSA National Register", "QILT", "official university pages", "CRICOS", "institution fee pages"],
    officialSources: [
      {
        category: "accreditation",
        label: "TEQSA National Register",
        publisher: "Tertiary Education Quality and Standards Agency",
        url: "https://www.teqsa.gov.au/national-register/about-national-register",
        source_type: "official_page",
        field_coverage: ["provider registration", "accredited courses", "CRICOS/QILT links"],
        notes: "Use for provider/course registration and accreditation context.",
      },
      {
        category: "student_outcomes",
        label: "QILT Graduate Outcomes Survey",
        publisher: "Quality Indicators for Learning and Teaching",
        url: "https://qilt.edu.au/surveys/graduate-outcomes-survey-%28gos%29",
        source_type: "official_page",
        field_coverage: ["employment outcomes", "graduate salary", "course experience"],
        notes: "Use downloaded report tables for outcomes; preserve report year and aggregation level.",
      },
    ],
    requiredEvidence: baseRequiredEvidence,
    queryTemplates: [
      "{college} official courses fees international students Australia",
      "{college} CRICOS course code tuition official",
      "{college} QILT graduate outcomes salary",
      "{college} scholarships international students official",
    ],
    verificationRules: [
      "Use CRICOS/TEQSA for international course registration checks.",
      "Separate domestic CSP fees from international tuition.",
      "Keep QILT aggregation notes visible.",
    ],
  },
  {
    country: "Germany",
    sourcePriority: ["DAAD programme database", "CHE/DAAD ranking", "official university pages", "state tuition rules", "institution admissions pages"],
    officialSources: [
      {
        category: "programmes",
        label: "DAAD International Programmes",
        publisher: "German Academic Exchange Service",
        url: "https://www2.daad.de/deutschland/studienangebote/international-programmes/en/result/",
        source_type: "official_page",
        field_coverage: ["international programmes", "language", "tuition", "application requirements", "deadlines"],
        notes: "Use for English-taught and international programme discovery.",
      },
      {
        category: "rankings",
        label: "CHE University Ranking via DAAD",
        publisher: "CHE / DAAD",
        url: "https://www.daad.de/en/studying-in-germany/universities/che-ranking/",
        source_type: "ranking_page",
        field_coverage: ["subject ranking", "student ratings", "research indicators", "international orientation"],
        notes: "Use for Germany-specific subject-level comparison, not global rank substitution.",
      },
    ],
    requiredEvidence: baseRequiredEvidence,
    queryTemplates: [
      "{college} DAAD international programmes tuition deadlines",
      "{college} official degree programmes fees English taught",
      "{college} application requirements international students official",
      "{college} CHE ranking subject DAAD",
    ],
    verificationRules: [
      "Many public universities have semester contributions rather than tuition; label this clearly.",
      "Track programme language and visa/living-cost requirements.",
      "Do not infer placement data unless an institution publishes career outcomes.",
    ],
  },
];

const defaultProfile: CountryResearchProfile = {
  country: "Other",
  sourcePriority: ["official institution pages", "official government/register sources", "official brochures", "rankings as fallback"],
  officialSources: [],
  requiredEvidence: baseRequiredEvidence,
  queryTemplates: [
    "{college} official programmes courses tuition fees",
    "{college} official admissions requirements international students",
    "{college} official career outcomes placement report",
    "{college} official scholarships financial aid",
  ],
  verificationRules: [
    "Use official institution pages before third-party aggregators.",
    "Mark records partial when only programme discovery is sourced.",
    "Never show unsourced fee or outcome values as verified.",
  ],
};

export function getCountryResearchProfile(country: string) {
  return countryResearchProfiles.find((profile) => profile.country === country) ?? { ...defaultProfile, country };
}

export function buildCountryResearchStatus() {
  return [...new Set(colleges.map((college) => college.country))]
    .sort()
    .map((country) => {
      const profile = getCountryResearchProfile(country);
      const countryColleges = colleges.filter((college) => college.country === country);
      const courses = countryColleges.flatMap((college) => college.courses);
      const qualities = countQuality(countryColleges.map((college) => college.data_quality));
      const courseQualities = countQuality(courses.map((course) => course.data_quality));
      const streams = [...new Set(courses.map((course) => course.stream))].sort();
      const degreeTypes = [...new Set(courses.map((course) => course.degree_type))].sort();
      const sourceCount = countryColleges.reduce((total, college) => total + college.source_links.length + college.courses.reduce((sum, course) => sum + course.source_links.length, 0), 0);

      return {
        country,
        totals: {
          colleges: countryColleges.length,
          courses: courses.length,
          source_count: sourceCount,
        },
        college_quality: qualities,
        course_quality: courseQualities,
        streams,
        degree_types: degreeTypes,
        profile,
        colleges: countryColleges.map((college) => ({
          id: college.id,
          slug: college.slug,
          name: college.name,
          city: college.city,
          type: college.type,
          data_quality: college.data_quality,
          source_count: college.source_links.length + college.courses.reduce((sum, course) => sum + course.source_links.length, 0),
          course_count: college.courses.length,
          streams: [...new Set(college.courses.map((course) => course.stream))].sort(),
          required_evidence: profile.requiredEvidence,
          recommended_queries: profile.queryTemplates.map((template) => template.replaceAll("{college}", college.name).replaceAll("{course}", "top course")),
        })),
      };
    });
}

export function buildFlatResearchQueue() {
  return buildCountryResearchStatus().flatMap((countryStatus) =>
    countryStatus.colleges.map((college) => ({
      slug: college.slug,
      name: college.name,
      country: countryStatus.country,
      city: college.city,
      type: college.type,
      data_quality: college.data_quality,
      course_count: college.course_count,
      streams: college.streams,
      source_count: college.source_count,
      source_priority: countryStatus.profile.sourcePriority,
      official_country_sources: countryStatus.profile.officialSources,
      required_evidence: college.required_evidence,
      recommended_queries: college.recommended_queries,
      verification_rules: countryStatus.profile.verificationRules,
    })),
  );
}

function countQuality(values: DataQuality[]) {
  return values.reduce<Record<DataQuality, number>>(
    (counts, value) => {
      counts[value] += 1;
      return counts;
    },
    { verified: 0, partial: 0, representative: 0 },
  );
}
