import Anthropic from "@anthropic-ai/sdk";
import type { CounselorResult, QuestionnaireAnswers } from "@/types/questionnaire";
import { colleges } from "@/lib/sample-data";
import { localCounselorResult } from "@/lib/recommendations";

const systemPrompt = `You are an expert education counselor with 20 years of experience helping students in India and abroad choose the right college and course.

Based on the student's profile data provided, give:
1. A personalized analysis of the student's profile (2-3 paragraphs, warm and encouraging tone)
2. Top 5 recommended colleges (with reasons why each fits this student)
3. Top 3 alternative/backup options
4. Key advice on entrance exam preparation needed
5. Scholarship opportunities they should explore
6. Timeline/action plan for the next 6 months
7. A counseling service plan covering application support, documents, tests, funding, visa, and pre-departure needs
8. One honest caution or thing they should be aware of

Format your response as JSON with keys:
{ analysis, top_picks, backup_options, exam_advice, scholarships, action_plan (array of steps), service_plan, caution }`;

export async function analyzeWithClaude(answers: QuestionnaireAnswers): Promise<CounselorResult> {
  const localResult = localCounselorResult(answers);

  if (!process.env.ANTHROPIC_API_KEY) {
    return localResult;
  }

  const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1800,
    system: systemPrompt,
    messages: [
      {
        role: "user",
        content: JSON.stringify({
          answers,
          ranked_recommendations: localResult,
          available_colleges: colleges.slice(0, 80).map(({ id, name, country, type, courses }) => ({ id, name, country, type, courses: courses.slice(0, 5).map((course) => ({ id: course.id, name: course.name, stream: course.stream, degree: course.degree_type, quality: course.data_quality })) })),
          instruction: "Preserve college_id, course_id, and service_plan ids from ranked_recommendations. You may improve the prose, exam advice, scholarships, action plan, service summaries, and caution, but do not invent colleges, courses, or unsupported guaranteed outcomes.",
        }),
      },
    ],
  });

  const text = message.content.map((part) => (part.type === "text" ? part.text : "")).join("");
  try {
    const parsed = JSON.parse(text) as CounselorResult;
    return {
      ...localResult,
      ...parsed,
      top_picks: parsed.top_picks?.length ? parsed.top_picks : localResult.top_picks,
      backup_options: parsed.backup_options?.length ? parsed.backup_options : localResult.backup_options,
      service_plan: parsed.service_plan?.length ? parsed.service_plan : localResult.service_plan,
    };
  } catch {
    return localResult;
  }
}
