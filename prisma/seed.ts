import { PrismaClient } from "@prisma/client";
import { colleges } from "../lib/sample-data";

const prisma = new PrismaClient();

async function main() {
  await prisma.shortlist.deleteMany();
  await prisma.studentProfile.deleteMany();
  await prisma.course.deleteMany();
  await prisma.outdatedReport.deleteMany();
  await prisma.college.deleteMany();

  for (const college of colleges) {
    await prisma.college.create({
      data: {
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
        established_year: college.established_year,
        campus_size_acres: college.campus_size_acres,
        total_students: college.total_students,
        international_students_pct: college.international_students_pct,
        accreditation: college.accreditation,
        website_url: college.website_url,
        logo_url: college.logo_url,
        description: college.description,
        notable_alumni: college.notable_alumni,
        research_output_score: college.research_output_score,
        avg_placement_pct: college.avg_placement_pct,
        median_salary_inr: college.median_salary_inr,
        highest_salary_inr: college.highest_salary_inr,
        top_recruiters: college.top_recruiters,
        scholarship_available: college.scholarship_available,
        hostel_available: college.hostel_available,
        hostel_fee_annual_inr: college.hostel_fee_annual_inr,
        data_quality: college.data_quality,
        source_links: college.source_links,
        last_verified_at: college.data_quality === "verified" ? new Date("2026-05-29") : null,
        verification_summary: college.verification_summary,
        courses: {
          create: college.courses.map((course) => ({
            name: course.name,
            degree_type: course.degree_type,
            stream: course.stream,
            specialization: course.specialization,
            duration_years: course.duration_years,
            total_seats: course.total_seats,
            fees_total_inr: course.fees_total_inr,
            fees_per_year_inr: course.fees_per_year_inr,
            fees_currency: course.fees_currency,
            fees_total_usd: course.fees_total_usd,
            application_fee_inr: course.application_fee_inr,
            application_fee_usd: course.application_fee_usd,
            application_deadline_round1: new Date(course.application_deadline_round1),
            application_deadline_round2: new Date(course.application_deadline_round2),
            application_deadline_round3: new Date(course.application_deadline_round3),
            entrance_exams_accepted: course.entrance_exams_accepted,
            min_entrance_score: course.min_entrance_score,
            min_gpa_10th: course.min_gpa_10th,
            min_gpa_12th: course.min_gpa_12th,
            min_bachelors_gpa: course.min_bachelors_gpa,
            work_experience_required_years: course.work_experience_required_years,
            avg_package_inr: course.avg_package_inr,
            median_package_inr: course.median_package_inr,
            highest_package_inr: course.highest_package_inr,
            placement_pct: course.placement_pct,
            top_companies_hiring: course.top_companies_hiring,
            mode: course.mode,
            language_of_instruction: course.language_of_instruction,
            scholarship_details: course.scholarship_details,
            data_quality: course.data_quality,
            source_links: course.source_links,
            fee_notes: course.fee_notes,
            placement_notes: course.placement_notes,
          })),
        },
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log(`Seeded ${colleges.length} colleges and ${colleges.flatMap((college) => college.courses).length} courses.`);
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
