import {
  BadgeCheck,
  Banknote,
  BookOpenCheck,
  BriefcaseBusiness,
  Building2,
  CalendarCheck2,
  ClipboardCheck,
  FilePenLine,
  GraduationCap,
  Handshake,
  Home,
  Landmark,
  Plane,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import type { QuestionnaireAnswers } from "@/types/questionnaire";

export type ServiceStage =
  | "profile"
  | "shortlist"
  | "applications"
  | "documents"
  | "tests"
  | "funding"
  | "offers"
  | "visa"
  | "predeparture"
  | "arrival";

export type CounselingService = {
  id: string;
  title: string;
  stage: ServiceStage;
  icon: typeof GraduationCap;
  summary: string;
  deliverables: string[];
  studentInputs: string[];
  automationIdeas: string[];
  benchmarkedFrom: string[];
  priority: "essential" | "recommended" | "optional";
};

export const counselingServices: CounselingService[] = [
  {
    id: "profile-evaluation",
    title: "Profile Evaluation",
    stage: "profile",
    icon: ClipboardCheck,
    summary: "Assess academics, scores, work experience, budget, country fit, risks, and realistic target range.",
    deliverables: ["Eligibility scorecard", "Dream/target/safe band", "Gap list for scores, GPA, documents, or budget", "Parent/student counseling notes"],
    studentInputs: ["Transcripts", "Exam scores", "Resume", "Budget and location preferences"],
    automationIdeas: ["Calculate eligibility gaps", "Flag missing documents", "Create a counselor-ready profile brief"],
    benchmarkedFrom: ["IDP profile assessment", "Yocket primary/secondary counselor model", "Edwise career counseling"],
    priority: "essential",
  },
  {
    id: "course-university-shortlist",
    title: "Course & University Shortlisting",
    stage: "shortlist",
    icon: GraduationCap,
    summary: "Build course-first recommendations across countries, rankings, fees, outcomes, deadlines, and student goals.",
    deliverables: ["8-12 course shortlist", "Country and city comparison", "ROI and employability notes", "Backup options"],
    studentInputs: ["Preferred stream", "Degree level", "Specialization", "Target intake"],
    automationIdeas: ["Course-first search", "Compare up to 3 options", "Source-quality warnings"],
    benchmarkedFrom: ["IDP course selection", "Yocket university-specific counseling", "Edwise admission guidance"],
    priority: "essential",
  },
  {
    id: "application-roadmap",
    title: "Application Roadmap",
    stage: "applications",
    icon: CalendarCheck2,
    summary: "Turn the shortlist into a round-wise application calendar with tasks, owners, and deadlines.",
    deliverables: ["Application tracker", "Round-wise deadline calendar", "Application fee budget", "Submission checklist"],
    studentInputs: ["Target intake", "Application portals", "Passport details", "Application budget"],
    automationIdeas: ["Deadline countdowns", "Application status board", "Fee and document reminders"],
    benchmarkedFrom: ["IDP application support", "Yocket application plans", "Edwise admission assistance"],
    priority: "essential",
  },
  {
    id: "sop-lor-resume",
    title: "SOP, LOR & Resume Studio",
    stage: "documents",
    icon: FilePenLine,
    summary: "Help students draft, review, and version admissions documents for each course and country.",
    deliverables: ["SOP outline and review", "Resume checklist", "LOR brag sheet", "Course-specific fit notes"],
    studentInputs: ["Academic projects", "Work experience", "Achievements", "Recommender details"],
    automationIdeas: ["Document readiness score", "Version history", "Country-specific writing checklist"],
    benchmarkedFrom: ["IDP SOP guidance", "Yocket editor workflow", "Edwise application documentation"],
    priority: "essential",
  },
  {
    id: "test-prep",
    title: "Entrance & English Test Prep",
    stage: "tests",
    icon: BookOpenCheck,
    summary: "Map target courses to required tests and build prep plans for JEE, NEET, CAT, GRE, GMAT, SAT, IELTS, TOEFL, and CLAT.",
    deliverables: ["Exam requirement matrix", "12-week prep plan", "Mock-test calendar", "Target score guidance"],
    studentInputs: ["Current scores", "Exam dates", "Weak areas", "Course requirements"],
    automationIdeas: ["Exam gap analysis", "Prep timeline", "Score update reminders"],
    benchmarkedFrom: ["IDP IELTS support", "Yocket GRE/test prep", "Edwise coaching"],
    priority: "recommended",
  },
  {
    id: "scholarships",
    title: "Scholarship & Assistantship Support",
    stage: "funding",
    icon: BadgeCheck,
    summary: "Identify merit aid, need aid, fee waivers, RA/TA options, country scholarships, and application requirements.",
    deliverables: ["Scholarship matches", "Eligibility notes", "Funding deadline calendar", "Essay/document checklist"],
    studentInputs: ["Family income range", "Academic merit", "Research/work profile", "Country targets"],
    automationIdeas: ["Scholarship matcher", "Deadline alerts", "Funding document tracker"],
    benchmarkedFrom: ["IDP scholarship guidance", "Yocket scholarship/RA/TA assistance", "Edwise finance and scholarship"],
    priority: "recommended",
  },
  {
    id: "loan-finance",
    title: "Education Loan & Finance Planning",
    stage: "funding",
    icon: Banknote,
    summary: "Estimate total cost, loan need, collateral/no-collateral options, sanction documents, and repayment risk.",
    deliverables: ["Cost-of-attendance budget", "Loan document checklist", "Funding gap analysis", "Forex/payment readiness notes"],
    studentInputs: ["Admission offer", "Fee estimate", "Co-borrower details", "Savings and collateral notes"],
    automationIdeas: ["Budget simulator", "Loan readiness checklist", "Currency toggle and cost timeline"],
    benchmarkedFrom: ["Yocket Finance", "IDP education loan support", "Edwise loan guidance"],
    priority: "recommended",
  },
  {
    id: "offer-decision",
    title: "Offer Letter & Final Decision Support",
    stage: "offers",
    icon: Handshake,
    summary: "Compare offers, scholarships, deposits, conditions, ROI, visa implications, and career pathways.",
    deliverables: ["Offer comparison", "Conditional offer checklist", "Deposit deadline tracker", "Final recommendation memo"],
    studentInputs: ["Offer letters", "Scholarship letters", "Course conditions", "Deposit deadlines"],
    automationIdeas: ["Offer comparison table", "Condition tracker", "Deposit reminders"],
    benchmarkedFrom: ["IDP offer letter guidance", "Edwise offer/admission counseling"],
    priority: "essential",
  },
  {
    id: "visa",
    title: "Visa & Compliance Guidance",
    stage: "visa",
    icon: ShieldCheck,
    summary: "Prepare country-specific visa documents, financial proof, interview readiness, insurance, and compliance tasks.",
    deliverables: ["Visa checklist", "Financial proof checklist", "Interview preparation notes", "Country-specific risk flags"],
    studentInputs: ["Passport", "Offer/CAS/I-20/CoE", "Financial documents", "Travel history"],
    automationIdeas: ["Visa document tracker", "Interview practice prompts", "Country rules checklist"],
    benchmarkedFrom: ["IDP visa assistance", "Edwise visa counseling"],
    priority: "essential",
  },
  {
    id: "housing-insurance-forex",
    title: "Accommodation, Insurance, Forex & SIM",
    stage: "predeparture",
    icon: Home,
    summary: "Support practical pre-departure needs after admission: housing, health insurance, banking, forex, SIM, and travel.",
    deliverables: ["Accommodation checklist", "Insurance readiness", "Forex/payment checklist", "SIM/bank/travel checklist"],
    studentInputs: ["Campus location", "Arrival date", "Budget", "Visa status"],
    automationIdeas: ["Pre-departure task board", "Arrival budget", "Packing and travel checklist"],
    benchmarkedFrom: ["IDP student essentials", "Edwise accommodation/travel/forex assistance", "Yocket essentials access"],
    priority: "recommended",
  },
  {
    id: "predeparture-briefing",
    title: "Pre-Departure Briefing",
    stage: "predeparture",
    icon: Plane,
    summary: "Prepare students and parents for travel, enrollment, immigration arrival, campus life, safety, and first-month tasks.",
    deliverables: ["Pre-departure checklist", "Parent briefing", "Arrival-week plan", "Emergency contacts"],
    studentInputs: ["Flight plan", "Housing status", "University onboarding tasks", "Destination country"],
    automationIdeas: ["Travel timeline", "Orientation checklist", "Emergency-info sheet"],
    benchmarkedFrom: ["IDP pre-departure briefings", "Edwise pre-departure and travel support"],
    priority: "recommended",
  },
  {
    id: "community-events",
    title: "Community, Events & Alumni Connect",
    stage: "arrival",
    icon: Users,
    summary: "Add webinars, university fairs, peer groups, alumni Q&A, and post-arrival support to reduce uncertainty.",
    deliverables: ["Event calendar", "Country/course peer groups", "Alumni questions list", "Mentorship matches"],
    studentInputs: ["Target country", "Course interest", "Admission stage", "Questions"],
    automationIdeas: ["Event recommendations", "Peer community cards", "Post-arrival check-ins"],
    benchmarkedFrom: ["IDP community/expos", "Yocket community and alumni reviews", "Edwise university delegate events"],
    priority: "optional",
  },
];

export const serviceStages: Array<{ id: ServiceStage; title: string; icon: typeof GraduationCap; summary: string }> = [
  { id: "profile", title: "Profile", icon: Sparkles, summary: "Know where the student stands." },
  { id: "shortlist", title: "Shortlist", icon: Building2, summary: "Find realistic course-college options." },
  { id: "applications", title: "Applications", icon: CalendarCheck2, summary: "Submit on time with clean tracking." },
  { id: "documents", title: "Documents", icon: FilePenLine, summary: "Prepare SOP, LOR, resume, and essays." },
  { id: "tests", title: "Tests", icon: BookOpenCheck, summary: "Plan entrance and English exams." },
  { id: "funding", title: "Funding", icon: Landmark, summary: "Scholarships, loans, and cost planning." },
  { id: "offers", title: "Offers", icon: Handshake, summary: "Choose the right admit." },
  { id: "visa", title: "Visa", icon: ShieldCheck, summary: "Prepare visa and compliance documents." },
  { id: "predeparture", title: "Pre-departure", icon: Plane, summary: "Housing, insurance, forex, SIM, travel." },
  { id: "arrival", title: "Arrival", icon: BriefcaseBusiness, summary: "Community, alumni, and first-month support." },
];

export function recommendedServicesForAnswers(answers: QuestionnaireAnswers) {
  const requested = new Set(answers.requestedServices || []);
  const wantsAbroad = (answers.locations || []).some((location) => location !== "India only" && location !== "Open to anywhere");
  const wantsFunding = answers.scholarships === "Yes" || answers.loans === "Yes";
  const hasExamGap = !!answers.examsPlanned || !(answers.examsTaken || []).length || (answers.examsTaken || []).includes("None yet");

  return counselingServices
    .filter((service) => {
      if (requested.has(service.id) || service.priority === "essential") return true;
      if (wantsFunding && service.stage === "funding") return true;
      if (wantsAbroad && ["visa", "predeparture", "arrival"].includes(service.stage)) return true;
      if (hasExamGap && service.stage === "tests") return true;
      return false;
    })
    .slice(0, 9);
}
