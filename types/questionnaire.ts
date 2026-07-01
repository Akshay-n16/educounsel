export type QuestionnaireAnswers = {
  name?: string;
  educationLevel?: string;
  stream?: string;
  marks10?: string;
  marks12?: string;
  bachelorsGpa?: string;
  studyAreas?: string[];
  degree?: string;
  specialization?: string;
  workExperience?: string;
  locations?: string[];
  cityType?: string;
  indiaRegion?: string;
  hostel?: string;
  budget?: string;
  scholarships?: string;
  loans?: string;
  examsTaken?: string[];
  examScores?: Record<string, string>;
  examsPlanned?: string;
  goals?: string[];
  expectedSalary?: string;
  priorities?: string[];
  requestedServices?: string[];
};

export type CounselorResult = {
  analysis: string;
  top_picks: Array<RecommendationPick>;
  backup_options: Array<RecommendationPick>;
  exam_advice: string;
  scholarships: string;
  action_plan: string[];
  service_plan?: Array<ServicePlanItem>;
  caution: string;
};

export type RecommendationPick = {
  college_id: number;
  course_id: number;
  college_name: string;
  course_name: string;
  reason: string;
  fit_score: number;
  data_quality: "verified" | "partial" | "representative";
  matched_reasons?: string[];
  missing_requirements?: string[];
};

export type ServicePlanItem = {
  id: string;
  title: string;
  stage: string;
  priority: "essential" | "recommended" | "optional";
  summary: string;
  deliverables: string[];
};
