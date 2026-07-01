import Link from "next/link";
import type { CounselorResult, RecommendationPick } from "@/types/questionnaire";
import { getCourseResult } from "@/lib/course-search";
import { formatInr } from "@/lib/format";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QualityBadge } from "@/components/source/SourceLinks";

export function AIResultCard({ result }: { result: CounselorResult }) {
  return (
    <div className="grid gap-6">
      <Card><CardHeader><CardTitle>Personalized Analysis</CardTitle></CardHeader><CardContent className="whitespace-pre-line leading-7 text-muted-foreground">{result.analysis}</CardContent></Card>
      <section>
        <h2 className="mb-3 font-heading text-2xl font-bold text-ec-navy">Your Top Course Picks</h2>
        <div className="grid gap-4 lg:grid-cols-2">{result.top_picks.map((pick) => <RecommendationCard key={`${pick.college_id}-${pick.course_id}`} pick={pick} />)}</div>
      </section>
      <section>
        <h2 className="mb-3 font-heading text-2xl font-bold text-ec-navy">Backup Options</h2>
        <div className="grid gap-4 lg:grid-cols-3">{result.backup_options.map((pick) => <RecommendationCard key={`${pick.college_id}-${pick.course_id}`} pick={pick} compact />)}</div>
      </section>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card><CardHeader><CardTitle>Exam Advice</CardTitle></CardHeader><CardContent className="leading-7 text-muted-foreground">{result.exam_advice}</CardContent></Card>
        <Card><CardHeader><CardTitle>Scholarships</CardTitle></CardHeader><CardContent className="leading-7 text-muted-foreground">{result.scholarships}</CardContent></Card>
      </div>
      <Card>
        <CardHeader><CardTitle>6-Month Action Plan</CardTitle></CardHeader>
        <CardContent className="grid gap-3">
          {result.action_plan.map((step, index) => (
            <div key={step} className="flex gap-3 rounded-lg border bg-white p-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ec-navy text-sm font-semibold text-white">{index + 1}</span>
              <p className="text-sm text-muted-foreground">{step}</p>
            </div>
          ))}
        </CardContent>
      </Card>
      {!!result.service_plan?.length && (
        <Card>
          <CardHeader><CardTitle>Counseling Service Roadmap</CardTitle></CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            {result.service_plan.map((service) => (
              <div key={service.id} className="rounded-lg border bg-white p-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="font-semibold text-ec-navy">{service.title}</div>
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">{service.stage}</div>
                  </div>
                  <Badge variant={service.priority === "essential" ? "default" : "secondary"}>{service.priority}</Badge>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{service.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {service.deliverables.slice(0, 3).map((item) => <Badge key={item} variant="outline">{item}</Badge>)}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
      <Alert>
        <AlertTitle>Honest caution</AlertTitle>
        <AlertDescription>{result.caution}</AlertDescription>
      </Alert>
    </div>
  );
}

function RecommendationCard({ pick, compact = false }: { pick: RecommendationPick; compact?: boolean }) {
  const result = getCourseResult(pick.college_id, pick.course_id);

  return (
    <Card className="rounded-lg">
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle>{pick.course_name}</CardTitle>
            <Link href={`/college/${result?.college.slug || ""}`} className="mt-1 block text-sm font-medium text-ec-highlight hover:underline">{pick.college_name}</Link>
          </div>
          <Badge className="bg-ec-accent text-white">{pick.fit_score}/100 fit</Badge>
        </div>
      </CardHeader>
      <CardContent className="grid gap-3 text-sm text-muted-foreground">
        <div className="flex flex-wrap gap-2">
          <QualityBadge quality={pick.data_quality} />
          {result && <Badge variant="secondary">{result.course.stream}</Badge>}
          {result && <Badge variant="secondary">{result.course.degree_type}</Badge>}
        </div>
        <p>{pick.reason}</p>
        {result && !compact && (
          <div className="grid grid-cols-3 gap-2 text-foreground">
            <Mini label="Fees" value={formatInr(result.course.fees_total_inr)} />
            <Mini label="Median" value={formatInr(result.course.median_package_inr)} />
            <Mini label="Placement" value={`${result.course.placement_pct}%`} />
          </div>
        )}
        {!!pick.missing_requirements?.length && <p><strong className="text-foreground">Check:</strong> {pick.missing_requirements.join(", ")}</p>}
      </CardContent>
    </Card>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return <div className="rounded-lg bg-muted p-2"><div className="text-xs text-muted-foreground">{label}</div><div className="metric-number font-semibold">{value}</div></div>;
}
