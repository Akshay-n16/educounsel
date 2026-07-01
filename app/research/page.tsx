import type { Metadata } from "next";
import { colleges } from "@/lib/sample-data";
import { buildCountryResearchStatus } from "@/lib/country-research";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { QualityBadge, SourceLinks } from "@/components/source/SourceLinks";

export const metadata: Metadata = {
  title: "Data Research Status",
  description: "Source verification status for EduCounsel college and course data.",
};

export default function ResearchPage() {
  const verified = colleges.filter((college) => college.data_quality === "verified");
  const partial = colleges.filter((college) => college.data_quality === "partial");
  const representative = colleges.filter((college) => college.data_quality === "representative");
  const allCourses = colleges.flatMap((college) => college.courses);
  const staleSources = colleges.flatMap((college) => college.source_links).filter((source) => new Date(source.accessed_at).getFullYear() < new Date().getFullYear()).length;
  const countryStatus = buildCountryResearchStatus();

  return (
    <div className="container-page py-8">
      <div className="mb-6">
        <h1 className="font-heading text-4xl font-bold text-ec-navy">Data Research Status</h1>
        <p className="mt-2 max-w-3xl text-muted-foreground">
          EduCounsel distinguishes verified source-backed records from representative seed data. The country-wise research pipeline prioritizes official college pages, official brochures/PDFs, government datasets, submitted-data PDFs, and current fee circulars.
        </p>
      </div>
      <div className="mb-6 grid gap-4 md:grid-cols-3 xl:grid-cols-6">
        <Card><CardHeader><CardTitle>Total colleges</CardTitle></CardHeader><CardContent className="metric-number text-3xl font-bold">{colleges.length}</CardContent></Card>
        <Card><CardHeader><CardTitle>Total courses</CardTitle></CardHeader><CardContent className="metric-number text-3xl font-bold">{allCourses.length}</CardContent></Card>
        <Card><CardHeader><CardTitle>Verified colleges</CardTitle></CardHeader><CardContent className="metric-number text-3xl font-bold">{verified.length}</CardContent></Card>
        <Card><CardHeader><CardTitle>Partial colleges</CardTitle></CardHeader><CardContent className="metric-number text-3xl font-bold">{partial.length}</CardContent></Card>
        <Card><CardHeader><CardTitle>Representative records</CardTitle></CardHeader><CardContent className="metric-number text-3xl font-bold">{representative.length}</CardContent></Card>
        <Card><CardHeader><CardTitle>Stale sources</CardTitle></CardHeader><CardContent className="metric-number text-3xl font-bold">{staleSources}</CardContent></Card>
      </div>
      <div className="mb-8 grid gap-4">
        {countryStatus.map((status) => (
          <Card key={status.country}>
            <CardHeader>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <CardTitle>{status.country}</CardTitle>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {status.totals.colleges} colleges · {status.totals.courses} courses · {status.totals.source_count} attached sources
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-ec-success text-white">{status.college_quality.verified} verified</Badge>
                  <Badge className="bg-ec-warning text-white">{status.college_quality.partial} partial</Badge>
                  <Badge variant="outline">{status.college_quality.representative} representative</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div>
                <div className="text-sm font-semibold text-ec-navy">Source priority</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {status.profile.sourcePriority.map((source) => <Badge key={source} variant="secondary">{source}</Badge>)}
                </div>
              </div>
              {status.profile.officialSources.length > 0 && (
                <div>
                  <div className="text-sm font-semibold text-ec-navy">Country-level official sources</div>
                  <div className="mt-2 grid gap-2 md:grid-cols-2">
                    {status.profile.officialSources.map((source) => (
                      <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="rounded-lg border p-3 text-sm transition-colors hover:bg-muted">
                        <div className="font-medium text-ec-highlight">{source.label}</div>
                        <div className="mt-1 text-xs text-muted-foreground">{source.publisher} · {source.category.replace("_", " ")}</div>
                        <p className="mt-2 text-muted-foreground">{source.notes}</p>
                      </a>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <div className="text-sm font-semibold text-ec-navy">Coverage</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {status.streams.map((stream) => <Badge key={stream} variant="outline">{stream}</Badge>)}
                </div>
              </div>
              <div className="overflow-hidden rounded-lg border">
                <div className="grid grid-cols-[1.5fr_1fr_auto_auto] gap-2 bg-muted px-3 py-2 text-xs font-semibold text-muted-foreground">
                  <span>College</span>
                  <span>Streams</span>
                  <span>Courses</span>
                  <span>Status</span>
                </div>
                {status.colleges.slice(0, 8).map((college) => (
                  <div key={college.id} className="grid grid-cols-[1.5fr_1fr_auto_auto] items-center gap-2 border-t px-3 py-2 text-sm">
                    <span className="font-medium">{college.name}</span>
                    <span className="truncate text-muted-foreground">{college.streams.join(", ")}</span>
                    <span className="metric-number">{college.course_count}</span>
                    <QualityBadge quality={college.data_quality} />
                  </div>
                ))}
                {status.colleges.length > 8 && <div className="border-t px-3 py-2 text-sm text-muted-foreground">+ {status.colleges.length - 8} more colleges in the generated research queue</div>}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4">
        {colleges.slice(0, 12).map((college) => (
          <Card key={college.id}>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <CardTitle>{college.name}</CardTitle>
                <QualityBadge quality={college.data_quality} />
              </div>
            </CardHeader>
            <CardContent className="grid gap-3">
              <p className="text-sm text-muted-foreground">{college.verification_summary}</p>
              <SourceLinks sources={college.source_links} />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
