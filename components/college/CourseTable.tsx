"use client";

import { useMemo, useState } from "react";
import type { Course } from "@/types/course";
import { formatInr } from "@/lib/format";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { QualityBadge, SourceLinks } from "@/components/source/SourceLinks";

export function CourseTable({ courses }: { courses: Course[] }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () => courses.filter((course) => `${course.name} ${course.stream} ${course.degree_type}`.toLowerCase().includes(query.toLowerCase())),
    [courses, query]
  );

  return (
    <div className="flex flex-col gap-4">
      <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter courses by stream or degree" aria-label="Filter courses" />
      <div className="overflow-x-auto rounded-lg border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Course</TableHead>
              <TableHead>Degree</TableHead>
              <TableHead>Stream</TableHead>
              <TableHead>Specialization</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Seats</TableHead>
              <TableHead>Total Fees</TableHead>
              <TableHead>Fees/Year</TableHead>
              <TableHead>Application Fee</TableHead>
              <TableHead>Median Salary</TableHead>
              <TableHead>Placement</TableHead>
              <TableHead>Mode</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Deadline</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((course) => (
              <TableRow key={course.id}>
                <TableCell className="font-medium">{course.name}</TableCell>
                <TableCell>{course.degree_type}</TableCell>
                <TableCell>{course.stream}</TableCell>
                <TableCell>{course.specialization}</TableCell>
                <TableCell>{course.duration_years} years</TableCell>
                <TableCell>{course.total_seats}</TableCell>
                <TableCell>{formatInr(course.fees_total_inr)}</TableCell>
                <TableCell>{formatInr(course.fees_per_year_inr)}</TableCell>
                <TableCell>{formatInr(course.application_fee_inr)}</TableCell>
                <TableCell>{formatInr(course.median_package_inr)}</TableCell>
                <TableCell>{course.placement_pct}%</TableCell>
                <TableCell>{course.mode}</TableCell>
                <TableCell><QualityBadge quality={course.data_quality} /></TableCell>
                <TableCell>{new Date(course.application_deadline_round1).toLocaleDateString("en-IN")}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <Accordion>
        {filtered.map((course) => (
          <AccordionItem key={course.id} value={String(course.id)}>
            <AccordionTrigger>{course.name} full details</AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-wrap gap-2">
                {course.entrance_exams_accepted.map((exam) => <Badge key={exam}>{exam}</Badge>)}
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Minimum 10th GPA: {course.min_gpa_10th}%. Minimum 12th GPA: {course.min_gpa_12th}%. Bachelors GPA: {course.min_bachelors_gpa || "Not required"}. Work experience: {course.work_experience_required_years || 0} years.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">Top hiring companies: {course.top_companies_hiring.join(", ")}.</p>
              <p className="mt-2 text-sm text-muted-foreground">Scholarship: {course.scholarship_details}</p>
              <p className="mt-2 text-sm text-muted-foreground">Language: {course.language_of_instruction}. Deadlines: Round 1 {new Date(course.application_deadline_round1).toLocaleDateString("en-IN")}, Round 2 {new Date(course.application_deadline_round2).toLocaleDateString("en-IN")}, Round 3 {new Date(course.application_deadline_round3).toLocaleDateString("en-IN")}.</p>
              <div className="mt-4 grid gap-3">
                {course.fee_notes && <p className="text-sm text-muted-foreground"><strong className="text-foreground">Fee note:</strong> {course.fee_notes}</p>}
                {course.placement_notes && <p className="text-sm text-muted-foreground"><strong className="text-foreground">Placement note:</strong> {course.placement_notes}</p>}
                <SourceLinks sources={course.source_links} />
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
