"use client";

import type { College } from "@/types/college";
import { formatInr } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { QualityBadge } from "@/components/source/SourceLinks";

export function CompareTable({ colleges }: { colleges: College[] }) {
  const lowestFee = Math.min(...colleges.map((college) => college.courses[0].fees_total_inr));
  const bestPlacement = Math.max(...colleges.map((college) => college.avg_placement_pct));

  const rows = [
    ["Ranking", (c: College) => `#${c.ranking_national ?? c.ranking_global}`],
    ["Type", (c: College) => c.type],
    ["Location", (c: College) => `${c.city}, ${c.country}`],
    ["Indexed Course", (c: College) => c.courses[0].name],
    ["Stream", (c: College) => c.courses[0].stream],
    ["Degree", (c: College) => c.courses[0].degree_type],
    ["Fees", (c: College) => formatInr(c.courses[0].fees_total_inr), (c: College) => c.courses[0].fees_total_inr === lowestFee ? "bg-ec-success/10 text-ec-success" : ""],
    ["Median Salary", (c: College) => formatInr(c.courses[0].median_package_inr)],
    ["Placement %", (c: College) => `${c.avg_placement_pct}%`, (c: College) => c.avg_placement_pct === bestPlacement ? "bg-ec-success/10 text-ec-success" : ""],
    ["Top Recruiters", (c: College) => c.top_recruiters.slice(0, 4).join(", ")],
    ["Application Deadline", (c: College) => new Date(c.courses[0].application_deadline_round1).toLocaleDateString("en-IN")],
    ["Entrance Exams", (c: College) => c.courses[0].entrance_exams_accepted.join(", ")],
    ["Accreditation", (c: College) => c.accreditation],
    ["Hostel", (c: College) => c.hostel_available ? `Yes, ${formatInr(c.hostel_fee_annual_inr)}/yr` : "No"],
    ["Scholarship", (c: College) => c.scholarship_available ? "Available" : "Limited"],
    ["Data Quality", (c: College) => c.data_quality],
    ["Source Count", (c: College) => String(c.source_links.length + c.courses[0].source_links.length)],
  ] as const;

  return (
    <div className="overflow-hidden rounded-lg border bg-white">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Field</TableHead>
            {colleges.map((college) => <TableHead key={college.id}>{college.name}</TableHead>)}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(([label, render, cellClass]) => (
            <TableRow key={label}>
              <TableCell className="font-medium">{label}</TableCell>
              {colleges.map((college) => (
                <TableCell key={college.id} className={cellClass?.(college)}>
                  {label === "Scholarship" ? <Badge variant="secondary">{render(college)}</Badge> : label === "Data Quality" ? <QualityBadge quality={college.data_quality} /> : render(college)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
