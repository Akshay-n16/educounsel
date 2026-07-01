"use client";

import Link from "next/link";
import { useState } from "react";
import { Download, Share2 } from "lucide-react";
import { courseSearchIndex } from "@/lib/course-search";
import { colleges as allColleges } from "@/lib/sample-data";
import { formatInr } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CollegeCard } from "@/components/college/CollegeCard";
import { QualityBadge } from "@/components/source/SourceLinks";

export function ShortlistExperience() {
  const [courseIds] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    return JSON.parse(localStorage.getItem("educounsel:shortlist-courses") || "[]") as string[];
  });
  const [legacyCollegeIds] = useState<number[]>(() => {
    if (typeof window === "undefined") return [];
    return JSON.parse(localStorage.getItem("educounsel:shortlist") || "[]") as number[];
  });
  const [notes, setNotes] = useState<Record<string, string>>(() => {
    if (typeof window === "undefined") return {};
    return JSON.parse(localStorage.getItem("educounsel:notes") || "{}") as Record<string, string>;
  });
  const courseResults = courseSearchIndex().filter((result) => courseIds.includes(result.id));
  const legacyColleges = allColleges.filter((college) => legacyCollegeIds.includes(college.id));

  function updateNote(id: string, note: string) {
    const next = { ...notes, [id]: note };
    setNotes(next);
    localStorage.setItem("educounsel:notes", JSON.stringify(next));
  }

  async function exportPdf() {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    doc.text("EduCounsel Course Shortlist", 14, 18);
    courseResults.forEach((result, index) => doc.text(`${index + 1}. ${result.course.name} - ${result.college.name} - ${notes[result.id] || "No notes"}`, 14, 32 + index * 10));
    doc.save("educounsel-shortlist.pdf");
  }

  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-4xl font-bold text-ec-navy">Shortlist</h1>
          <p className="mt-2 text-muted-foreground">Saved course-college pairs and notes are stored locally until Supabase Auth is connected.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigator.clipboard.writeText(window.location.href)}><Share2 data-icon="inline-start" /> Share link</Button>
          <Button onClick={exportPdf}><Download data-icon="inline-start" /> Export PDF</Button>
        </div>
      </div>
      {courseResults.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {courseResults.map((result) => (
            <Card key={result.id}>
              <CardHeader>
                <CardTitle>{result.course.name}</CardTitle>
                <Link href={`/college/${result.college.slug}`} className="text-sm font-medium text-ec-highlight hover:underline">{result.college.name}</Link>
              </CardHeader>
              <CardContent className="grid gap-3">
                <div className="flex flex-wrap gap-2">
                  <Badge>{result.course.stream}</Badge>
                  <Badge variant="secondary">{result.course.degree_type}</Badge>
                  <QualityBadge quality={result.data_quality} />
                </div>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <Mini label="Fees" value={formatInr(result.course.fees_total_inr)} />
                  <Mini label="Median" value={formatInr(result.course.median_package_inr)} />
                  <Mini label="Placement" value={`${result.course.placement_pct}%`} />
                </div>
                <Textarea value={notes[result.id] || ""} onChange={(event) => updateNote(result.id, event.target.value)} placeholder="Add notes for this course" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : legacyColleges.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {legacyColleges.map((college) => <CollegeCard key={college.id} college={college} />)}
        </div>
      ) : (
        <Card><CardHeader><CardTitle>No courses saved yet</CardTitle></CardHeader><CardContent className="text-muted-foreground">Shortlist courses from the search page to build your decision set.</CardContent></Card>
      )}
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return <div className="rounded-lg bg-muted p-2"><div className="text-xs text-muted-foreground">{label}</div><div className="metric-number font-semibold">{value}</div></div>;
}
