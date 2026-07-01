"use client";

import Fuse from "fuse.js";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Grid2X2, Heart, List, MapPin, Scale } from "lucide-react";
import type { CourseSearchResult } from "@/types/search";
import { courseSearchIndex } from "@/lib/course-search";
import { formatInr } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { defaultFilters, FilterSidebar, type SearchFilters } from "@/components/search/FilterSidebar";
import { SearchBar } from "@/components/search/SearchBar";
import { DeadlineCountdown } from "@/components/college/DeadlineCountdown";
import { QualityBadge } from "@/components/source/SourceLinks";

const allResults = courseSearchIndex();
const fuse = new Fuse(allResults, {
  keys: ["college.name", "college.city", "college.country", "college.type", "course.name", "course.specialization", "course.stream", "course.degree_type"],
  threshold: 0.32,
});

export function SearchExperience() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<SearchFilters>(defaultFilters());
  const [view, setView] = useState<"card" | "table">("card");
  const [sort, setSort] = useState("ranking");
  const [page, setPage] = useState(1);
  const [compareIds, setCompareIds] = useState<number[]>([]);

  useEffect(() => {
    const readCompare = () => setCompareIds(JSON.parse(localStorage.getItem("educounsel:compare") || "[]"));
    readCompare();
    window.addEventListener("educounsel:storage", readCompare);
    return () => window.removeEventListener("educounsel:storage", readCompare);
  }, []);

  const results = useMemo(() => {
    const base = query.trim() ? fuse.search(query).map((result) => ({ ...result.item, matched_fields: result.matches?.map((match) => String(match.key)) || [] })) : allResults;
    return base
      .filter((result) => matchFilters(result, filters))
      .sort((a, b) => sortResults(a, b, sort));
  }, [query, filters, sort]);

  const paged = results.slice((page - 1) * 20, page * 20);

  return (
    <div className="container-page py-8">
      <div className="mb-6 flex flex-col gap-3">
        <h1 className="font-heading text-4xl font-bold text-ec-navy">Search Courses & Colleges</h1>
        <p className="max-w-3xl text-muted-foreground">Course-first search across the 500-college catalog. Every row is a specific course at a specific college, with data-quality labels and source status.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <FilterSidebar filters={filters} setFilters={(next) => { setPage(1); setFilters(next); }} />
        <section className="flex flex-col gap-4">
          <Card className="rounded-lg">
            <CardContent className="flex flex-col gap-3 pt-0 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0 flex-1"><SearchBar value={query} onChange={(value) => { setPage(1); setQuery(value); }} /></div>
              <div className="flex flex-wrap items-center gap-2">
                <select value={sort} onChange={(event) => setSort(event.target.value)} className="h-8 rounded-lg border bg-background px-2 text-sm" aria-label="Sort results">
                  <option value="ranking">Ranking</option>
                  <option value="fees-low">Fees Low-High</option>
                  <option value="fees-high">Fees High-Low</option>
                  <option value="salary">Median Salary</option>
                  <option value="placement">Placement %</option>
                  <option value="quality">Data Quality</option>
                </select>
                <Button variant={view === "card" ? "default" : "outline"} size="icon-sm" onClick={() => setView("card")} aria-label="Card view"><Grid2X2 /></Button>
                <Button variant={view === "table" ? "default" : "outline"} size="icon-sm" onClick={() => setView("table")} aria-label="Table view"><List /></Button>
              </div>
            </CardContent>
          </Card>
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Showing {paged.length} of {results.length} course results</p>
            <Badge variant="secondary">20 per page</Badge>
          </div>
          {paged.length === 0 ? (
            <Card><CardContent className="py-8 text-center text-muted-foreground">No courses match the selected filters. Loosen fees, data quality, or location filters.</CardContent></Card>
          ) : view === "card" ? (
            <div className="grid gap-4 xl:grid-cols-2">
              {paged.map((result) => <CourseResultCard key={result.id} result={result} />)}
            </div>
          ) : (
            <TableView results={paged} />
          )}
          <div className="flex justify-center gap-2">
            <Button variant="outline" disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))}>Previous</Button>
            <Button variant="outline" disabled={page * 20 >= results.length} onClick={() => setPage((value) => value + 1)}>Next</Button>
          </div>
        </section>
      </div>
      {compareIds.length >= 2 && (
        <div className="fixed inset-x-4 bottom-20 z-40 mx-auto max-w-3xl rounded-lg border bg-ec-navy p-4 text-white shadow-xl md:bottom-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2"><Scale /> {compareIds.length} colleges selected for compare</div>
            <Link href={`/compare?ids=${compareIds.slice(0, 3).join(",")}`} className="inline-flex h-9 items-center justify-center rounded-lg bg-ec-accent px-3 text-sm font-semibold text-white">Open Compare</Link>
          </div>
        </div>
      )}
    </div>
  );
}

function CourseResultCard({ result }: { result: CourseSearchResult }) {
  const [shortlisted, setShortlisted] = useState(false);
  const [compared, setCompared] = useState(false);

  useEffect(() => {
    const syncState = () => {
      const shortlist = JSON.parse(localStorage.getItem("educounsel:shortlist-courses") || "[]") as string[];
      const compare = JSON.parse(localStorage.getItem("educounsel:compare") || "[]") as number[];
      setShortlisted(shortlist.includes(result.id));
      setCompared(compare.includes(result.college.id));
    };
    syncState();
    window.addEventListener("educounsel:storage", syncState);
    return () => window.removeEventListener("educounsel:storage", syncState);
  }, [result.college.id, result.id]);

  function toggleCourseShortlist() {
    const existing = JSON.parse(localStorage.getItem("educounsel:shortlist-courses") || "[]") as string[];
    const next = existing.includes(result.id) ? existing.filter((id) => id !== result.id) : [...existing, result.id];
    localStorage.setItem("educounsel:shortlist-courses", JSON.stringify(next));
    setShortlisted(next.includes(result.id));
    window.dispatchEvent(new CustomEvent("educounsel:storage", { detail: { key: "shortlist-courses" } }));
  }

  function toggleCompare() {
    const existing = JSON.parse(localStorage.getItem("educounsel:compare") || "[]") as number[];
    const next = existing.includes(result.college.id)
      ? existing.filter((id) => id !== result.college.id)
      : existing.length >= 3
        ? existing
        : [...existing, result.college.id];
    localStorage.setItem("educounsel:compare", JSON.stringify(next));
    setCompared(next.includes(result.college.id));
    window.dispatchEvent(new CustomEvent("educounsel:storage", { detail: { key: "compare" } }));
  }

  return (
    <Card className="rounded-lg">
      <CardHeader className="grid-cols-[auto_1fr_auto] items-start gap-3">
        <Image src={result.college.logo_url} alt={`${result.college.name} logo`} width={44} height={44} className="rounded-lg border bg-white" />
        <div className="min-w-0">
          <CardTitle className="truncate text-base">{result.course.name}</CardTitle>
          <Link href={`/college/${result.college.slug}`} className="mt-1 block truncate text-sm font-medium text-ec-highlight hover:underline">{result.college.name}</Link>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1"><MapPin /> {result.college.city}, {result.college.country}</span>
            <Badge variant="outline">{result.course.stream}</Badge>
            <Badge variant="outline">{result.course.degree_type}</Badge>
          </div>
        </div>
        <Badge className="bg-ec-navy text-white">#{result.college.ranking_national ?? result.college.ranking_global}</Badge>
      </CardHeader>
      <CardContent className="grid gap-3">
        <div className="grid grid-cols-3 gap-2 text-sm">
          <Metric label="Total fees" value={result.fees_display} />
          <Metric label="Median salary" value={result.salary_display} />
          <Metric label="Placement" value={result.placement_display} />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <QualityBadge quality={result.data_quality} />
          <Badge variant="secondary">{result.source_count} sources</Badge>
          <DeadlineCountdown date={result.course.application_deadline_round1} />
          {result.college.scholarship_available && <Badge variant="secondary">Scholarship</Badge>}
        </div>
      </CardContent>
      <CardFooter className="flex flex-wrap justify-between gap-2">
        <label className="flex items-center gap-2 text-sm">
          <Checkbox checked={compared} onCheckedChange={toggleCompare} aria-label={`Add ${result.college.name} to compare`} />
          <Scale /> Compare college
        </label>
        <div className="flex gap-2">
          <Button variant={shortlisted ? "default" : "outline"} onClick={toggleCourseShortlist}><Heart data-icon="inline-start" /> {shortlisted ? "Saved" : "Shortlist"}</Button>
          <Link href={`/college/${result.college.slug}`} className="inline-flex h-8 items-center rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/80">View Details</Link>
        </div>
      </CardFooter>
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

function matchFilters(result: CourseSearchResult, filters: SearchFilters) {
  return (
    (!filters.countries.length || filters.countries.includes(result.college.country)) &&
    (!filters.streams.length || filters.streams.includes(result.course.stream)) &&
    (!filters.degrees.length || filters.degrees.includes(result.course.degree_type)) &&
    (!filters.specializations.length || filters.specializations.includes(result.course.specialization)) &&
    (!filters.types.length || filters.types.includes(result.college.type)) &&
    (!filters.exams.length || result.course.entrance_exams_accepted.some((exam) => filters.exams.includes(exam))) &&
    (!filters.mode.length || filters.mode.includes(result.course.mode)) &&
    (!filters.dataQuality.length || filters.dataQuality.includes(result.data_quality)) &&
    (!filters.verifiedOnly || result.data_quality === "verified") &&
    (!filters.scholarship || result.college.scholarship_available) &&
    result.course.fees_total_inr <= filters.maxFees &&
    result.course.median_package_inr >= filters.minSalary &&
    result.course.placement_pct >= filters.minPlacement &&
    (result.college.ranking_national ?? result.college.ranking_global ?? 999) <= filters.ranking
  );
}

function sortResults(a: CourseSearchResult, b: CourseSearchResult, sort: string) {
  if (sort === "fees-low") return a.course.fees_total_inr - b.course.fees_total_inr;
  if (sort === "fees-high") return b.course.fees_total_inr - a.course.fees_total_inr;
  if (sort === "salary") return b.course.median_package_inr - a.course.median_package_inr;
  if (sort === "placement") return b.course.placement_pct - a.course.placement_pct;
  if (sort === "quality") return qualityRank(b.data_quality) - qualityRank(a.data_quality);
  return (a.college.ranking_national ?? a.college.ranking_global ?? 999) - (b.college.ranking_national ?? b.college.ranking_global ?? 999);
}

function qualityRank(value: CourseSearchResult["data_quality"]) {
  return value === "verified" ? 3 : value === "partial" ? 2 : 1;
}

function TableView({ results }: { results: CourseSearchResult[] }) {
  return (
    <div className="overflow-hidden rounded-lg border bg-white">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Course</TableHead>
            <TableHead>College</TableHead>
            <TableHead>Degree</TableHead>
            <TableHead>Fees</TableHead>
            <TableHead>Median Salary</TableHead>
            <TableHead>Quality</TableHead>
            <TableHead>Deadline</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {results.map((result) => (
            <TableRow key={result.id}>
              <TableCell><div className="font-medium">{result.course.name}</div><div className="text-xs text-muted-foreground">{result.course.stream} | {result.course.specialization}</div></TableCell>
              <TableCell><Link href={`/college/${result.college.slug}`} className="font-medium text-ec-highlight hover:underline">{result.college.name}</Link><div className="text-xs text-muted-foreground">{result.college.city}, {result.college.country}</div></TableCell>
              <TableCell>{result.course.degree_type}</TableCell>
              <TableCell>{formatInr(result.course.fees_total_inr)}</TableCell>
              <TableCell>{formatInr(result.course.median_package_inr)}</TableCell>
              <TableCell><QualityBadge quality={result.data_quality} /></TableCell>
              <TableCell><span className="inline-flex items-center gap-1"><CalendarDays /> {new Date(result.course.application_deadline_round1).toLocaleDateString("en-IN")}</span></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
