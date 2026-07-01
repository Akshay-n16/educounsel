"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart, MapPin, Scale } from "lucide-react";
import type { College } from "@/types/college";
import { formatInr, formatUsd, inrToUsd } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { DeadlineCountdown } from "@/components/college/DeadlineCountdown";
import { QualityBadge } from "@/components/source/SourceLinks";

export function CollegeCard({
  college,
  compact = false,
  selectable = false,
}: {
  college: College;
  compact?: boolean;
  selectable?: boolean;
}) {
  const [shortlisted, setShortlisted] = useState(() => {
    if (typeof window === "undefined") return false;
    const shortlist = JSON.parse(localStorage.getItem("educounsel:shortlist") || "[]") as number[];
    return shortlist.includes(college.id);
  });
  const [compared, setCompared] = useState(() => {
    if (typeof window === "undefined") return false;
    const compare = JSON.parse(localStorage.getItem("educounsel:compare") || "[]") as number[];
    return compare.includes(college.id);
  });
  const course = college.courses[0];

  useEffect(() => {
    const syncState = () => {
      const shortlist = JSON.parse(localStorage.getItem("educounsel:shortlist") || "[]") as number[];
      const compare = JSON.parse(localStorage.getItem("educounsel:compare") || "[]") as number[];
      setShortlisted(shortlist.includes(college.id));
      setCompared(compare.includes(college.id));
    };
    window.addEventListener("educounsel:storage", syncState);
    return () => window.removeEventListener("educounsel:storage", syncState);
  }, [college.id]);

  function toggleList(key: "shortlist" | "compare", max?: number) {
    const storageKey = `educounsel:${key}`;
    const existing = JSON.parse(localStorage.getItem(storageKey) || "[]") as number[];
    const next = existing.includes(college.id)
      ? existing.filter((id) => id !== college.id)
      : max && existing.length >= max
        ? existing
        : [...existing, college.id];
    localStorage.setItem(storageKey, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent("educounsel:storage", { detail: { key } }));
    if (key === "shortlist") setShortlisted(next.includes(college.id));
    if (key === "compare") setCompared(next.includes(college.id));
  }

  return (
    <Card className={cn("rounded-lg", compact && "gap-2 py-3")}>
      <CardHeader className={cn("grid-cols-[auto_1fr_auto] items-start gap-3", compact && "px-3")}>
        <Image src={college.logo_url} alt={`${college.name} logo`} width={44} height={44} className="rounded-lg border bg-white" />
        <div className="min-w-0">
          <CardTitle className="truncate text-base">{college.name}</CardTitle>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1"><MapPin /> {college.city}, {college.country}</span>
            <Badge variant="outline">{college.type}</Badge>
          </div>
        </div>
        <Badge className="bg-ec-navy text-white">#{college.ranking_national ?? college.ranking_global}</Badge>
      </CardHeader>
      <CardContent className={cn("grid gap-3", compact && "px-3")}>
        <div>
          <div className="font-medium">{course.name}</div>
          <div className="text-sm text-muted-foreground">{course.duration_years} yrs | {course.specialization}</div>
        </div>
        {!compact && (
          <div className="grid grid-cols-3 gap-2 text-sm">
            <Metric label="Fees" value={`${formatInr(course.fees_total_inr)} / ${formatUsd(course.fees_total_usd || inrToUsd(course.fees_total_inr))}`} />
            <Metric label="Median salary" value={formatInr(course.median_package_inr)} />
            <Metric label="Placement" value={`${course.placement_pct}%`} />
          </div>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <QualityBadge quality={college.data_quality} />
          <DeadlineCountdown date={course.application_deadline_round1} />
          {college.scholarship_available && <Badge variant="secondary">Scholarship</Badge>}
        </div>
      </CardContent>
      {!compact && (
        <CardFooter className="flex flex-wrap justify-between gap-2">
          <div className="flex items-center gap-3">
            {selectable && (
              <label className="flex items-center gap-2 text-sm">
                <Checkbox checked={compared} onCheckedChange={() => toggleList("compare", 3)} aria-label={`Add ${college.name} to compare`} />
                <Scale /> Compare
              </label>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant={shortlisted ? "default" : "outline"} onClick={() => toggleList("shortlist")}>
              <Heart data-icon="inline-start" />
              {shortlisted ? "Saved" : "Shortlist"}
            </Button>
            <Link href={`/college/${college.slug}`} className="inline-flex h-8 items-center rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/80">
              View Details
            </Link>
          </div>
        </CardFooter>
      )}
    </Card>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-muted p-2">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="metric-number mt-1 font-semibold">{value}</div>
    </div>
  );
}
