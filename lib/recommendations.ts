import type { CounselorResult, QuestionnaireAnswers, RecommendationPick } from "@/types/questionnaire";
import type { CourseSearchResult } from "@/types/search";
import { courseSearchIndex } from "@/lib/course-search";
import { recommendedServicesForAnswers } from "@/lib/counseling-services";

const studyAreaToStreams: Record<string, string[]> = {
  "Engineering & Technology": ["Engineering"],
  "Business & Management": ["Management", "Commerce"],
  "Science & Research": ["Science"],
  "Medicine & Health": ["Medicine", "Science"],
  Law: ["Law"],
  "Design & Architecture": ["Design"],
  "Arts & Humanities": ["Arts"],
  "Commerce & Finance": ["Commerce", "Management"],
};

const degreeBuckets: Record<string, string[]> = {
  UG: ["BTech", "BSc", "BBA", "BDes", "BA", "BCom", "BA LLB", "LLB", "MBBS", "Diploma"],
  PG: ["MTech", "MBA", "MSc", "MDes", "LLM", "Executive MBA", "Diploma"],
  PhD: ["PhD"],
};

export function scoreRecommendations(answers: QuestionnaireAnswers) {
  const streams = new Set((answers.studyAreas || []).flatMap((area) => studyAreaToStreams[area] || []));
  const degreeSet = new Set(answers.degree ? degreeBuckets[answers.degree] || [] : []);
  const locations = new Set(answers.locations || []);
  const exams = new Set([...(answers.examsTaken || []), ...(answers.examsPlanned ? answers.examsPlanned.split(/[,/;]+/).map((item) => item.trim()).filter(Boolean) : [])]);
  const maxBudget = parseBudget(answers.budget);
  const targetSalary = parseSalary(answers.expectedSalary);
  const specialization = (answers.specialization || "").toLowerCase();
  const wantsScholarship = answers.scholarships === "Yes";

  return courseSearchIndex()
    .map((result) => {
      const matched: string[] = [];
      const missing: string[] = [];
      let score = 35;

      if (!locations.size || locations.has("Open to anywhere")) {
        score += 4;
      } else if (locations.has("India only") && result.college.country === "India") {
        score += 24;
        matched.push("India preference");
      } else if (locations.has(result.college.country)) {
        score += 24;
        matched.push(`${result.college.country} preference`);
      } else {
        score -= 24;
        missing.push("preferred country");
      }

      if (!streams.size || streams.has(result.course.stream)) {
        score += streams.size ? 24 : 4;
        if (streams.size) matched.push(result.course.stream);
      } else {
        score -= 22;
        missing.push("preferred stream");
      }

      if (!degreeSet.size || degreeSet.has(result.course.degree_type)) {
        score += degreeSet.size ? 14 : 3;
        if (degreeSet.size) matched.push(result.course.degree_type);
      } else {
        score -= 18;
        missing.push("preferred degree level");
      }

      if (specialization) {
        if (`${result.course.name} ${result.course.specialization}`.toLowerCase().includes(specialization)) {
          score += 12;
          matched.push("specialization interest");
        } else {
          score -= 4;
        }
      }

      if (maxBudget) {
        if (result.course.fees_total_inr <= maxBudget) {
          score += 12;
          matched.push("budget fit");
        } else {
          score -= Math.min(18, Math.round((result.course.fees_total_inr - maxBudget) / 500000));
          missing.push("budget stretch");
        }
      }

      if (exams.size) {
        const examMatch = result.course.entrance_exams_accepted.some((exam) => exams.has(exam));
        if (examMatch) {
          score += 10;
          matched.push("exam alignment");
        } else {
          score -= 6;
          missing.push("entrance exam");
        }
      }

      if (targetSalary && result.course.median_package_inr >= targetSalary) {
        score += 8;
        matched.push("salary goal");
      }

      if (wantsScholarship && result.college.scholarship_available) {
        score += 6;
        matched.push("scholarship availability");
      }

      score += result.course.placement_pct >= 85 ? 6 : result.course.placement_pct >= 70 ? 3 : 0;
      score += result.data_quality === "verified" ? 7 : result.data_quality === "partial" ? 3 : 0;

      const priorities = answers.priorities || [];
      if (priorities.slice(0, 3).includes("Low Fees") && maxBudget && result.course.fees_total_inr <= maxBudget) score += 5;
      if (priorities.slice(0, 3).includes("Placement Record") && result.course.placement_pct >= 80) score += 5;
      if (priorities.slice(0, 3).includes("College Brand/Reputation") && (result.college.ranking_national || result.college.ranking_global || 999) <= 50) score += 5;
      if (priorities.slice(0, 3).includes("Research Opportunities") && result.course.degree_type === "PhD") score += 5;

      return { result, score: clamp(score, 1, 100), matched, missing };
    })
    .sort((a, b) => b.score - a.score);
}

export function localCounselorResult(answers: QuestionnaireAnswers): CounselorResult {
  const scored = scoreRecommendations(answers);
  const top = scored.slice(0, 5).map(toPick);
  const backup = scored.slice(5, 8).map(toPick);
  const name = answers.name || "Your";
  const servicePlan = recommendedServicesForAnswers(answers).map((service) => ({
    id: service.id,
    title: service.title,
    stage: service.stage,
    priority: service.priority,
    summary: service.summary,
    deliverables: service.deliverables.slice(0, 4),
  }));

  return {
    analysis: `${name} profile has been matched against ${scored.length.toLocaleString("en-IN")} college-course options. The strongest recommendations are the ones that align with your location, stream, degree level, budget, entrance exams, and priority ranking.\n\nThe list below is course-specific, so it avoids recommending a college in isolation when the actual programme is not a fit. Records marked representative or partial should be treated as planning leads until the official source links are verified.`,
    top_picks: top,
    backup_options: backup,
    exam_advice: examAdvice(answers, top),
    scholarships: answers.scholarships === "Yes" ? "Prioritize verified scholarship pages, fee-waiver circulars, assistantships, and country-specific financial aid before final shortlisting." : "Even if scholarships are not a primary need, check merit aid and fee-waiver deadlines before submitting applications.",
    action_plan: ["Shortlist 8-12 course-specific options", "Verify official fees, seats, exams, and deadlines", "Map entrance exams to each target course", "Prepare SOP/resume/LOR drafts", "Apply in the earliest feasible round", "Review backup options and financing"],
    service_plan: servicePlan,
    caution: "Do not treat representative fee or placement estimates as final. Confirm official brochures, fee circulars, and placement reports before paying application fees.",
  };
}

function toPick(item: { result: CourseSearchResult; score: number; matched: string[]; missing: string[] }): RecommendationPick {
  return {
    college_id: item.result.college.id,
    course_id: item.result.course.id,
    college_name: item.result.college.name,
    course_name: item.result.course.name,
    reason: `${item.result.course.name} at ${item.result.college.name} matches ${item.matched.slice(0, 4).join(", ") || "your broad profile"} with ${item.result.data_quality} data quality.`,
    fit_score: item.score,
    data_quality: item.result.data_quality,
    matched_reasons: item.matched,
    missing_requirements: item.missing,
  };
}

function parseBudget(value?: string) {
  if (!value) return null;
  if (value.includes("Under")) return 500000;
  if (value.includes("5-15")) return 1500000;
  if (value.includes("15-30")) return 3000000;
  if (value.includes("30-60")) return 6000000;
  if (value.includes("60L-1")) return 10000000;
  if (value.includes("Above ₹1")) return 20000000;
  if (value.includes("20,000-$50,000")) return 4150000;
  if (value.includes("50,000-$100,000")) return 8300000;
  if (value.includes("100,000-$200,000")) return 16600000;
  return 25000000;
}

function parseSalary(value?: string) {
  if (!value) return null;
  if (value.includes("5-10")) return 500000;
  if (value.includes("10-20")) return 1000000;
  if (value.includes("20-50")) return 2000000;
  if (value.includes("50L")) return 5000000;
  if (value.includes("$60K")) return 4980000;
  if (value.includes("$100K")) return 8300000;
  return null;
}

function examAdvice(answers: QuestionnaireAnswers, picks: RecommendationPick[]) {
  const exams = new Set(picks.flatMap((pick) => {
    const result = courseSearchIndex().find((item) => item.college.id === pick.college_id && item.course.id === pick.course_id);
    return result?.course.entrance_exams_accepted || [];
  }));
  const taken = new Set(answers.examsTaken || []);
  const pending = Array.from(exams).filter((exam) => !taken.has(exam));
  return pending.length
    ? `Your likely target exams include ${pending.slice(0, 6).join(", ")}. Build a 12-week mock-test and revision calendar around the highest-frequency exams.`
    : "Your selected exams align well with the current recommendations. Focus on score improvement, official deadlines, and document readiness.";
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}
