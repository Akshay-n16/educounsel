import wikidataCandidates from "@/data/wikidata-colleges.json";
import type { College } from "@/types/college";
import type { Course } from "@/types/course";
import type { DataQuality, EvidenceSource } from "@/types/source";
import { slugify } from "@/lib/format";
import { applyVerifiedOverlay } from "@/lib/verified-data";

type CollegeSeed = {
  name: string;
  country: string;
  city: string;
  state: string;
  type: string;
  rankingSource: string;
  profile?: "engineering" | "management" | "medical" | "law" | "design" | "science" | "liberal" | "commerce" | "aviation";
  source?: EvidenceSource;
};

type WikidataCandidate = {
  name: string;
  country: string;
  city: string;
  wikidata_url: string;
};

type CourseTemplate = [string, string, string, number];

const currentAccessDate = "2026-05-29";

const indiaSeeds: CollegeSeed[] = [
  ["IIT Bombay", "Mumbai", "Maharashtra", "IIT"], ["IIT Delhi", "New Delhi", "Delhi", "IIT"], ["IIT Madras", "Chennai", "Tamil Nadu", "IIT"],
  ["IIT Kanpur", "Kanpur", "Uttar Pradesh", "IIT"], ["IIT Kharagpur", "Kharagpur", "West Bengal", "IIT"], ["IIT Roorkee", "Roorkee", "Uttarakhand", "IIT"],
  ["IIT Guwahati", "Guwahati", "Assam", "IIT"], ["IIT Hyderabad", "Hyderabad", "Telangana", "IIT"], ["IIT Indore", "Indore", "Madhya Pradesh", "IIT"],
  ["IIT BHU Varanasi", "Varanasi", "Uttar Pradesh", "IIT"], ["IIT Gandhinagar", "Gandhinagar", "Gujarat", "IIT"], ["IIT Ropar", "Rupnagar", "Punjab", "IIT"],
  ["IIT Jodhpur", "Jodhpur", "Rajasthan", "IIT"], ["IIT Patna", "Patna", "Bihar", "IIT"], ["IIT Mandi", "Mandi", "Himachal Pradesh", "IIT"],
  ["IIT Palakkad", "Palakkad", "Kerala", "IIT"], ["IIT Tirupati", "Tirupati", "Andhra Pradesh", "IIT"], ["IIT Dhanbad", "Dhanbad", "Jharkhand", "IIT"],
  ["IIT Bhilai", "Bhilai", "Chhattisgarh", "IIT"], ["IIT Goa", "Ponda", "Goa", "IIT"], ["IIT Jammu", "Jammu", "Jammu and Kashmir", "IIT"],
  ["IIT Dharwad", "Dharwad", "Karnataka", "IIT"], ["IIT Bhubaneswar", "Bhubaneswar", "Odisha", "IIT"],
  ["NIT Trichy", "Tiruchirappalli", "Tamil Nadu", "NIT"], ["NIT Warangal", "Warangal", "Telangana", "NIT"], ["NIT Surathkal", "Mangalore", "Karnataka", "NIT"],
  ["NIT Calicut", "Kozhikode", "Kerala", "NIT"], ["NIT Rourkela", "Rourkela", "Odisha", "NIT"], ["MNIT Jaipur", "Jaipur", "Rajasthan", "NIT"],
  ["MNNIT Allahabad", "Prayagraj", "Uttar Pradesh", "NIT"], ["NIT Kurukshetra", "Kurukshetra", "Haryana", "NIT"], ["VNIT Nagpur", "Nagpur", "Maharashtra", "NIT"],
  ["NIT Durgapur", "Durgapur", "West Bengal", "NIT"],
].map(([name, city, state, type]) => ({ name, country: "India", city, state, type, rankingSource: "NIRF", profile: "engineering" }));

const specialistSeeds: CollegeSeed[] = [
  ["IIM Ahmedabad", "Ahmedabad", "Gujarat", "IIM", "management"], ["IIM Bangalore", "Bengaluru", "Karnataka", "IIM", "management"], ["IIM Calcutta", "Kolkata", "West Bengal", "IIM", "management"],
  ["IIM Lucknow", "Lucknow", "Uttar Pradesh", "IIM", "management"], ["IIM Kozhikode", "Kozhikode", "Kerala", "IIM", "management"], ["IIM Indore", "Indore", "Madhya Pradesh", "IIM", "management"],
  ["AIIMS Delhi", "New Delhi", "Delhi", "Public", "medical"], ["CMC Vellore", "Vellore", "Tamil Nadu", "Private", "medical"], ["AFMC Pune", "Pune", "Maharashtra", "Public", "medical"],
  ["NLSIU Bangalore", "Bengaluru", "Karnataka", "Public", "law"], ["NLU Delhi", "New Delhi", "Delhi", "Public", "law"], ["NALSAR Hyderabad", "Hyderabad", "Telangana", "Public", "law"],
  ["NID Ahmedabad", "Ahmedabad", "Gujarat", "Autonomous", "design"], ["MIT Institute of Design", "Pune", "Maharashtra", "Private", "design"],
  ["BITS Pilani", "Pilani", "Rajasthan", "Private", "engineering"], ["BITS Goa", "Goa", "Goa", "Private", "engineering"], ["BITS Hyderabad", "Hyderabad", "Telangana", "Private", "engineering"],
  ["VIT Vellore", "Vellore", "Tamil Nadu", "Private", "engineering"], ["Manipal Institute of Technology", "Manipal", "Karnataka", "Private", "engineering"], ["SRM Institute of Science and Technology", "Chennai", "Tamil Nadu", "Deemed", "engineering"],
  ["Amity University Noida", "Noida", "Uttar Pradesh", "Private", "liberal"], ["Christ University", "Bengaluru", "Karnataka", "Private", "commerce"], ["Symbiosis International University", "Pune", "Maharashtra", "Deemed", "management"],
  ["NMIMS Mumbai", "Mumbai", "Maharashtra", "Deemed", "management"], ["SP Jain Institute of Management and Research", "Mumbai", "Maharashtra", "Private", "management"],
  ["Ashoka University", "Sonipat", "Haryana", "Private", "liberal"], ["Delhi University", "New Delhi", "Delhi", "Public", "liberal"], ["Jadavpur University", "Kolkata", "West Bengal", "Public", "engineering"], ["Anna University", "Chennai", "Tamil Nadu", "Public", "engineering"],
].map(([name, city, state, type, profile]) => ({ name, country: "India", city, state, type, rankingSource: "NIRF", profile: profile as CollegeSeed["profile"] }));

const abroadSeeds: CollegeSeed[] = [
  ["MIT", "USA", "Cambridge", "Massachusetts", "Foreign", "engineering"], ["Stanford University", "USA", "Stanford", "California", "Foreign", "engineering"], ["Harvard University", "USA", "Cambridge", "Massachusetts", "Foreign", "liberal"],
  ["Carnegie Mellon University", "USA", "Pittsburgh", "Pennsylvania", "Foreign", "engineering"], ["UC Berkeley", "USA", "Berkeley", "California", "Foreign", "engineering"], ["Caltech", "USA", "Pasadena", "California", "Foreign", "science"],
  ["Georgia Tech", "USA", "Atlanta", "Georgia", "Foreign", "engineering"], ["University of Michigan", "USA", "Ann Arbor", "Michigan", "Foreign", "engineering"], ["Purdue University", "USA", "West Lafayette", "Indiana", "Foreign", "engineering"],
  ["UT Austin", "USA", "Austin", "Texas", "Foreign", "engineering"], ["USC", "USA", "Los Angeles", "California", "Foreign", "liberal"], ["NYU", "USA", "New York", "New York", "Foreign", "commerce"],
  ["Columbia University", "USA", "New York", "New York", "Foreign", "liberal"], ["Cornell University", "USA", "Ithaca", "New York", "Foreign", "engineering"],
  ["University of Oxford", "UK", "Oxford", "England", "Foreign", "liberal"], ["University of Cambridge", "UK", "Cambridge", "England", "Foreign", "science"], ["Imperial College London", "UK", "London", "England", "Foreign", "engineering"],
  ["UCL", "UK", "London", "England", "Foreign", "liberal"], ["University of Edinburgh", "UK", "Edinburgh", "Scotland", "Foreign", "science"], ["King's College London", "UK", "London", "England", "Foreign", "medical"], ["University of Manchester", "UK", "Manchester", "England", "Foreign", "engineering"],
  ["University of Toronto", "Canada", "Toronto", "Ontario", "Foreign", "science"], ["University of British Columbia", "Canada", "Vancouver", "British Columbia", "Foreign", "science"], ["McGill University", "Canada", "Montreal", "Quebec", "Foreign", "medical"],
  ["University of Waterloo", "Canada", "Waterloo", "Ontario", "Foreign", "engineering"], ["McMaster University", "Canada", "Hamilton", "Ontario", "Foreign", "medical"],
  ["University of Melbourne", "Australia", "Melbourne", "Victoria", "Foreign", "liberal"], ["University of Sydney", "Australia", "Sydney", "New South Wales", "Foreign", "medical"], ["UNSW Sydney", "Australia", "Sydney", "New South Wales", "Foreign", "engineering"],
  ["Australian National University", "Australia", "Canberra", "ACT", "Foreign", "science"], ["Monash University", "Australia", "Melbourne", "Victoria", "Foreign", "medical"],
  ["Technical University of Munich", "Germany", "Munich", "Bavaria", "Foreign", "engineering"], ["RWTH Aachen University", "Germany", "Aachen", "North Rhine-Westphalia", "Foreign", "engineering"], ["Karlsruhe Institute of Technology", "Germany", "Karlsruhe", "Baden-Wurttemberg", "Foreign", "engineering"],
  ["National University of Singapore", "Singapore", "Singapore", "Singapore", "Foreign", "engineering"], ["Nanyang Technological University", "Singapore", "Singapore", "Singapore", "Foreign", "engineering"], ["Singapore Management University", "Singapore", "Singapore", "Singapore", "Foreign", "commerce"],
  ["Singapore University of Technology and Design", "Singapore", "Singapore", "Singapore", "Foreign", "design"], ["Singapore Institute of Technology", "Singapore", "Singapore", "Singapore", "Foreign", "engineering"], ["Singapore University of Social Sciences", "Singapore", "Singapore", "Singapore", "Foreign", "liberal"],
  ["James Cook University Singapore", "Singapore", "Singapore", "Singapore", "Foreign", "science"], ["LASALLE College of the Arts", "Singapore", "Singapore", "Singapore", "Foreign", "design"], ["Nanyang Academy of Fine Arts", "Singapore", "Singapore", "Singapore", "Foreign", "design"],
  ["ETH Zurich", "Switzerland", "Zurich", "Zurich", "Foreign", "engineering"], ["EPFL", "Switzerland", "Lausanne", "Vaud", "Foreign", "engineering"], ["University of Amsterdam", "Netherlands", "Amsterdam", "North Holland", "Foreign", "liberal"], ["Sciences Po", "France", "Paris", "Ile-de-France", "Foreign", "law"],
].map(([name, country, city, state, type, profile]) => ({ name, country, city, state, type, rankingSource: "QS", profile: profile as CollegeSeed["profile"] }));

const recruiters = ["Google", "Microsoft", "Amazon", "McKinsey", "Goldman Sachs", "Deloitte", "TCS", "Infosys", "Flipkart", "Accenture", "BCG", "JP Morgan", "Adobe", "Samsung", "Meta"];
const sectors = ["IT", "Finance", "Consulting", "Core Engineering", "Product", "Research"];

const courseFamilies: Record<NonNullable<CollegeSeed["profile"]>, CourseTemplate[]> = {
  engineering: [
    ["BTech", "Engineering", "Computer Science and Engineering", 4], ["BTech", "Engineering", "Electronics and Communication", 4], ["BTech", "Engineering", "Electrical Engineering", 4],
    ["BTech", "Engineering", "Mechanical Engineering", 4], ["BTech", "Engineering", "Civil Engineering", 4], ["BTech", "Engineering", "Chemical Engineering", 4],
    ["BTech", "Engineering", "Aerospace Engineering", 4], ["BTech", "Engineering", "Artificial Intelligence and Data Science", 4], ["BSc", "Science", "Mathematics and Computing", 3],
    ["MTech", "Engineering", "Data Science", 2], ["MBA", "Management", "Technology Management", 2],
  ],
  management: [["MBA", "Management", "Finance", 2], ["MBA", "Management", "Marketing", 2], ["MBA", "Management", "Business Analytics", 2], ["Executive MBA", "Management", "Leadership", 1], ["BBA", "Management", "General Management", 3], ["PhD", "Management", "Strategy", 4], ["Diploma", "Management", "Entrepreneurship", 1]],
  medical: [["MBBS", "Medicine", "General Medicine", 5.5], ["MD", "Medicine", "Internal Medicine", 3], ["BSc", "Medicine", "Nursing", 4], ["MSc", "Science", "Clinical Research", 2], ["Diploma", "Medicine", "Public Health", 1], ["PhD", "Medicine", "Public Health", 4]],
  law: [["BA LLB", "Law", "Integrated Law", 5], ["LLB", "Law", "Legal Studies", 3], ["LLM", "Law", "Corporate Law", 1], ["Diploma", "Law", "Intellectual Property Law", 1], ["PhD", "Law", "Policy Research", 4]],
  design: [["BDes", "Design", "Product Design", 4], ["BDes", "Design", "Communication Design", 4], ["BDes", "Design", "Interaction Design", 4], ["MDes", "Design", "UX Design", 2], ["Diploma", "Design", "Animation and Game Design", 1], ["PhD", "Design", "Design Research", 4]],
  science: [["BSc", "Science", "Computer Science", 3], ["BSc", "Science", "Physics", 3], ["BSc", "Science", "Biotechnology", 3], ["MSc", "Science", "Data Science", 2], ["MSc", "Science", "Applied Mathematics", 2], ["PhD", "Science", "Research", 4]],
  liberal: [["BSc", "Science", "Economics", 3], ["BA", "Arts", "Psychology", 3], ["BA", "Arts", "Political Science", 3], ["BBA", "Management", "Business Studies", 3], ["LLB", "Law", "Law", 3], ["Diploma", "Arts", "Public Policy", 1], ["PhD", "Arts", "Humanities Research", 4]],
  commerce: [["BBA", "Commerce", "Finance", 3], ["BSc", "Commerce", "Accounting and Analytics", 3], ["MBA", "Management", "Finance", 2], ["MSc", "Commerce", "Financial Engineering", 2], ["Diploma", "Commerce", "Banking and FinTech", 1], ["PhD", "Commerce", "Accounting Research", 4]],
  aviation: [["BSc", "Science", "Aviation Management", 3], ["Diploma", "Engineering", "Aircraft Maintenance", 1], ["MBA", "Management", "Aviation Management", 2], ["BTech", "Engineering", "Aerospace Engineering", 4]],
};

function inferProfile(name: string, type: string): NonNullable<CollegeSeed["profile"]> {
  const value = `${name} ${type}`.toLowerCase();
  if (/medical|medicine|health|aiims|hospital|nursing|pharma/.test(value)) return "medical";
  if (/law|legal|judicial/.test(value)) return "law";
  if (/design|arts|fashion|architecture|fine arts|nafa|lasalle/.test(value)) return "design";
  if (/business|management|commerce|economics|finance|iim|sp jain/.test(value)) return "management";
  if (/technology|engineering|technical|polytechnic|institute of technology|iit|nit|bits/.test(value)) return "engineering";
  if (/science|research|caltech/.test(value)) return "science";
  if (/aviation|aerospace/.test(value)) return "aviation";
  return "liberal";
}

function deadlines(index: number) {
  const year = new Date().getFullYear() + 1;
  return {
    r1: `${year}-01-${String(10 + (index % 15)).padStart(2, "0")}`,
    r2: `${year}-03-${String(5 + (index % 18)).padStart(2, "0")}`,
    r3: `${year}-06-${String(1 + (index % 20)).padStart(2, "0")}`,
  };
}

function sourceFor(seed: CollegeSeed): EvidenceSource[] {
  if (seed.source) return [seed.source];
  return [];
}

function courseQuality(seed: CollegeSeed): DataQuality {
  return seed.source ? "partial" : "representative";
}

function coursesFor(seed: CollegeSeed, collegeId: number, index: number): Course[] {
  const isAbroad = seed.country !== "India";
  const profile = seed.profile ?? inferProfile(seed.name, seed.type);
  const templates = courseFamilies[profile];
  const quality = courseQuality(seed);
  const sources = sourceFor(seed);

  return templates.map(([degree, stream, specialization, duration], offset) => {
    const d = deadlines(index + offset);
    const isUg = ["BTech", "BSc", "BBA", "BDes", "BA", "BCom", "BA LLB", "LLB", "MBBS"].includes(degree);
    const baseFee = isAbroad
      ? 2200000 + (index % 80) * 65000 + offset * 180000
      : seed.type === "IIT" || seed.type === "NIT"
        ? 850000 + (index % 20) * 12000 + offset * 18000
        : profile === "medical"
          ? 1800000 + (index % 35) * 45000 + offset * 90000
          : 550000 + (index % 45) * 26000 + offset * 65000;
    const salary = isAbroad
      ? 4200000 + (index % 75) * 60000 + offset * 180000
      : profile === "management"
        ? 1600000 + (index % 60) * 45000 + offset * 90000
        : profile === "medical"
          ? 900000 + (index % 35) * 22000 + offset * 45000
          : 650000 + (index % 70) * 25000 + offset * 65000;
    const exams = isAbroad
      ? ["SAT", "GRE", "IELTS", "TOEFL"]
      : stream === "Engineering" ? ["JEE Main", "JEE Advanced"]
        : stream === "Management" ? ["CAT", "GMAT"]
          : stream === "Medicine" ? ["NEET"]
            : stream === "Law" ? ["CLAT"]
              : stream === "Design" ? ["UCEED", "NID DAT"]
                : ["CUET"];

    return {
      id: collegeId * 100 + offset + 1,
      college_id: collegeId,
      name: `${degree} ${specialization}`,
      degree_type: degree,
      stream,
      specialization,
      duration_years: duration,
      total_seats: isAbroad ? 60 + offset * 12 : isUg ? 60 + ((index + offset) % 6) * 20 : 30 + ((index + offset) % 4) * 15,
      fees_total_inr: baseFee,
      fees_per_year_inr: Math.round(baseFee / duration),
      fees_currency: isAbroad ? "USD" : "INR",
      fees_total_usd: isAbroad ? Math.round(baseFee / 83) : 0,
      application_fee_inr: isAbroad ? 9500 + offset * 800 : 1500 + offset * 350,
      application_fee_usd: isAbroad ? 110 + offset * 15 : 0,
      application_deadline_round1: d.r1,
      application_deadline_round2: d.r2,
      application_deadline_round3: d.r3,
      entrance_exams_accepted: exams,
      min_entrance_score: Object.fromEntries(exams.map((exam) => [exam, exam === "IELTS" ? "6.5+" : "competitive score as per admission cycle"])),
      min_gpa_10th: 60,
      min_gpa_12th: stream === "Engineering" || stream === "Medicine" ? 75 : 60,
      min_bachelors_gpa: degree === "MBA" || degree === "MTech" || degree === "MSc" || degree === "LLM" || degree === "MDes" ? 6.5 : 0,
      work_experience_required_years: degree === "Executive MBA" ? 3 : degree === "MBA" && isAbroad ? 2 : 0,
      avg_package_inr: salary,
      median_package_inr: Math.round(salary * 0.88),
      highest_package_inr: Math.round(salary * 2.2),
      placement_pct: Math.min(99, 62 + ((index + offset) % 34)),
      top_companies_hiring: recruiters.slice(offset % 8, (offset % 8) + 6),
      mode: offset % 9 === 0 ? "Hybrid" : offset % 11 === 0 ? "Online" : "Full-time",
      language_of_instruction: "English",
      scholarship_details: isAbroad ? "Scholarship availability must be verified on the official programme page before applying." : "Merit, need-based, and category-specific aid may apply; verify official fee circulars.",
      data_quality: quality,
      source_links: sources,
      fee_notes: quality === "partial" ? "Institution identity is source-backed; fee values are representative until official fee circulars are attached." : "Representative estimate; not source-verified.",
      placement_notes: quality === "partial" ? "Institution identity is source-backed; placement values are representative until official placement or NIRF data is attached." : "Representative estimate; not source-verified.",
    } satisfies Course;
  });
}

function wikidataSeeds(existingSlugs: Set<string>): CollegeSeed[] {
  const rows = wikidataCandidates as WikidataCandidate[];
  const mapped = rows
    .filter((row) => row.name && row.country)
    .map((row) => ({
      name: row.name,
      country: row.country === "United States" ? "USA" : row.country === "United Kingdom" ? "UK" : row.country,
      city: row.city || row.country,
      state: row.city || row.country,
      type: row.country === "India" ? "Public" : "Foreign",
      rankingSource: "Wikidata candidate",
      profile: inferProfile(row.name, "Foreign"),
      source: {
        label: `${row.name} Wikidata institution record`,
        url: row.wikidata_url,
        publisher: "Wikidata",
        source_type: "third_party" as const,
        accessed_at: currentAccessDate,
        confidence: 0.45,
        field_coverage: ["institution_identity", "country", "city_when_available"],
        notes: "Used as a broad catalog candidate only; course, fee, and placement details remain labeled partial/representative until official sources are attached.",
      },
    }))
    .filter((seed) => !existingSlugs.has(slugify(seed.name)));

  return mapped;
}

function buildSeeds() {
  const curated = [...indiaSeeds, ...specialistSeeds, ...abroadSeeds];
  const slugs = new Set(curated.map((seed) => slugify(seed.name)));
  const all = [...curated, ...wikidataSeeds(slugs)];
  const unique = new Map<string, CollegeSeed>();
  for (const seed of all) {
    const slug = slugify(seed.name);
    if (!unique.has(slug)) unique.set(slug, seed);
    if (unique.size >= 500) break;
  }
  return Array.from(unique.values());
}

export function buildCatalog(): College[] {
  return buildSeeds().map((seed, index) => {
    const id = index + 1;
    const isAbroad = seed.country !== "India";
    const courses = coursesFor(seed, id, index);
    const median = Math.round(courses.reduce((sum, c) => sum + c.median_package_inr, 0) / courses.length);
    const sourceLinks = sourceFor(seed);
    const dataQuality = seed.source ? "partial" : "representative";
    const catalogCollege: College = {
      id,
      name: seed.name,
      slug: slugify(seed.name),
      country: seed.country,
      city: seed.city,
      state_province: seed.state,
      type: seed.type,
      ranking_national: seed.country === "India" ? index + 1 : null,
      ranking_global: isAbroad ? index + 1 : 80 + index,
      ranking_source: seed.rankingSource,
      established_year: Math.max(1850, 1950 - (index % 35) + (seed.type === "IIT" ? 8 : 0)),
      campus_size_acres: isAbroad ? 80 + (index % 12) * 35 : 25 + (index % 20) * 24,
      total_students: isAbroad ? 4000 + index * 120 : 1200 + index * 140,
      international_students_pct: isAbroad ? 8 + (index % 25) : 1 + (index % 7),
      accreditation: seed.type === "IIM" ? "AACSB / EQUIS candidates where applicable" : isAbroad ? "Verify regional/accreditation body" : seed.type === "Private" ? "Verify NAAC / statutory approval" : "Verify official statutory status",
      website_url: `https://www.${slugify(seed.name).replace(/-/g, "")}.edu`,
      logo_url: `https://avatar.vercel.sh/${encodeURIComponent(seed.name)}.svg?text=${encodeURIComponent(seed.name.slice(0, 2))}`,
      description: `${seed.name} is included in EduCounsel's ${dataQuality} catalog for ${seed.city}, ${seed.country}. Course, fee, and placement values remain visibly labeled unless official sources are attached.`,
      notable_alumni: ["Verify from official alumni sources"],
      research_output_score: Math.min(99, 50 + (index % 42)),
      avg_placement_pct: Math.round(courses.reduce((sum, c) => sum + c.placement_pct, 0) / courses.length),
      median_salary_inr: median,
      highest_salary_inr: Math.round(Math.max(...courses.map((c) => c.highest_package_inr))),
      top_recruiters: recruiters.slice(index % 7, (index % 7) + 6),
      scholarship_available: index % 3 !== 0 || isAbroad,
      hostel_available: true,
      hostel_fee_annual_inr: isAbroad ? 650000 + index * 6000 : 65000 + index * 1400,
      courses,
      reviews: [
        { author: "Research pending", program: courses[0].name, rating: 0, faculty: 0, placement: 0, campus: 0, text: "Student review data is not source-verified yet." },
      ],
      data_quality: dataQuality,
      source_links: sourceLinks,
      verification_summary: dataQuality === "partial"
        ? "Institution identity/location is source-backed from Wikidata; course, fee, and placement details require official verification."
        : "Representative seed data. Replace before production use.",
    };
    return catalogCollege;
  }).map(applyVerifiedOverlay);
}

export const colleges = buildCatalog();
export const courses = colleges.flatMap((college) => college.courses);
export const streams = Array.from(new Set(courses.map((course) => course.stream))).sort();
export const countries = Array.from(new Set(colleges.map((college) => college.country))).sort();
export const degreeTypes = Array.from(new Set(courses.map((course) => course.degree_type))).sort();
export const entranceExams = Array.from(new Set(courses.flatMap((course) => course.entrance_exams_accepted))).sort();
export const specializations = Array.from(new Set(courses.map((course) => course.specialization))).sort();
export const placementSectors = sectors;

export function getCollegeBySlug(slug: string) {
  return colleges.find((college) => college.slug === slug);
}

export function getCollegesByIds(ids: number[]) {
  return colleges.filter((college) => ids.includes(college.id));
}
