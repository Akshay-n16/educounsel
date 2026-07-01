import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, FileCheck2, GraduationCap, Handshake, Plane, WalletCards } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Resources",
  description: "Entrance exam, scholarship, visa, and application checklist resources for college admissions.",
};

const sections = [
  { title: "Entrance Exam Guide", icon: GraduationCap, items: ["JEE: Physics, Chemistry, Maths, mock-heavy prep", "CAT/GMAT/GRE: Quant, verbal, reasoning, writing", "IELTS/TOEFL: speaking, writing, listening, reading calendar"] },
  { title: "Scholarship Database", icon: WalletCards, items: ["Merit-based institute awards", "Need-based waivers and state schemes", "Assistantships for research and postgraduate students"] },
  { title: "Visa Guide", icon: Plane, items: ["USA F-1: I-20, SEVIS, financial proof", "UK Student: CAS, funds, health surcharge", "Canada/Australia: study permit and GTE documents"] },
  { title: "Application Checklist", icon: FileCheck2, items: ["SOP with fit and evidence", "LOR request plan and brag sheet", "Resume for grad school or MBA applications"] },
  { title: "Counseling Services", icon: Handshake, items: ["Profile evaluation and course shortlisting", "Applications, SOP/LOR/resume, and offer decisions", "Loans, scholarships, visa, housing, forex, and pre-departure"] },
];

export default function ResourcesPage() {
  return (
    <div className="container-page py-8">
      <div className="mb-6">
        <h1 className="font-heading text-4xl font-bold text-ec-navy">Admissions Resources</h1>
        <p className="mt-2 max-w-3xl text-muted-foreground">Static guides for exams, scholarships, visas, and application readiness.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <Card key={section.title}>
              <CardHeader>
                <div className="grid size-10 place-items-center rounded-lg bg-ec-navy text-white"><Icon /></div>
                <CardTitle>{section.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-3 text-sm text-muted-foreground">
                  {section.items.map((item) => <li key={item} className="flex gap-2"><BookOpen className="mt-0.5 shrink-0" /> {item}</li>)}
                </ul>
                {section.title === "Counseling Services" && <Link href="/services" className="mt-4 inline-flex text-sm font-semibold text-ec-accent hover:underline">View service workflows</Link>}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
