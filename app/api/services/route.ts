import { NextResponse } from "next/server";
import { counselingServices, serviceStages } from "@/lib/counseling-services";

export async function GET() {
  return NextResponse.json({
    stages: serviceStages.map((stage) => ({
      id: stage.id,
      title: stage.title,
      summary: stage.summary,
    })),
    services: counselingServices.map((service) => ({
      id: service.id,
      title: service.title,
      stage: service.stage,
      summary: service.summary,
      deliverables: service.deliverables,
      studentInputs: service.studentInputs,
      automationIdeas: service.automationIdeas,
      benchmarkedFrom: service.benchmarkedFrom,
      priority: service.priority,
    })),
  });
}
