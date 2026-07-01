import { NextResponse } from "next/server";
import { analyzeWithClaude } from "@/lib/claude";

export async function POST(request: Request) {
  const answers = await request.json();
  const result = await analyzeWithClaude(answers);
  return NextResponse.json(result);
}
