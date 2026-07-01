import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    exams: [
      { name: "JEE Main", months: "January / April", focus: "PCM, speed, accuracy" },
      { name: "JEE Advanced", months: "May / June", focus: "Concept depth and problem solving" },
      { name: "CAT", months: "November", focus: "Quant, VARC, DILR" },
      { name: "GMAT", months: "Year-round", focus: "Quant, verbal, data insights" },
      { name: "GRE", months: "Year-round", focus: "Quant, verbal, analytical writing" },
      { name: "IELTS / TOEFL", months: "Year-round", focus: "English proficiency" },
    ],
  });
}
