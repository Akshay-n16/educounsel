import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Building2, ExternalLink, GraduationCap, Home, Map, Users } from "lucide-react";
import { getCollegeBySlug } from "@/lib/sample-data";
import { formatInr } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CourseTable } from "@/components/college/CourseTable";
import { PlacementChart } from "@/components/college/PlacementChart";
import { OutdatedReportButton } from "@/components/college/OutdatedReportButton";
import { QualityBadge, SourceCard } from "@/components/source/SourceLinks";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const college = getCollegeBySlug(slug);
  if (!college) return { title: "College not found" };
  return {
    title: college.name,
    description: `${college.name} courses, fees, placements, admissions, reviews, and campus details.`,
    openGraph: { title: `${college.name} | EduCounsel`, description: college.description },
  };
}

export default async function CollegeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const college = getCollegeBySlug(slug);
  if (!college) notFound();
  const streamSummary = Array.from(new Set(college.courses.map((course) => course.stream))).sort();

  return (
    <div>
      <section className="bg-ec-navy text-white">
        <div className="container-page py-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex items-start gap-4">
              <Image src={college.logo_url} alt={`${college.name} logo`} width={72} height={72} className="rounded-lg border bg-white" />
              <div>
                <div className="mb-3 flex flex-wrap gap-2">
                  <Badge className="bg-white text-ec-navy">{college.ranking_source} #{college.ranking_national ?? college.ranking_global}</Badge>
                  <Badge className="bg-ec-accent text-white">{college.type}</Badge>
                  <QualityBadge quality={college.data_quality} />
                </div>
                <h1 className="font-heading text-4xl font-bold md:text-5xl">{college.name}</h1>
                <p className="mt-3 max-w-3xl text-white/75">{college.city}, {college.state_province}, {college.country}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <OutdatedReportButton collegeId={college.id} />
              <Link href={college.website_url} target="_blank" className="inline-flex h-8 items-center gap-2 rounded-lg bg-ec-accent px-3 text-sm font-medium text-white">
                Official site <ExternalLink />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page py-8">
        <Tabs defaultValue="overview" className="gap-6">
          <TabsList className="flex h-auto w-full flex-wrap justify-start">
            {["overview", "courses", "placements", "admissions", "campus", "reviews", "sources"].map((tab) => (
              <TabsTrigger key={tab} value={tab} className="capitalize">{tab}</TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value="overview">
            <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
              <Card>
                <CardHeader><CardTitle>About {college.name}</CardTitle></CardHeader>
                <CardContent className="grid gap-4 leading-7 text-muted-foreground">
                  <p>{college.description}</p>
                  {college.verification_summary && <p className="rounded-lg bg-muted p-3 text-sm">{college.verification_summary}</p>}
                </CardContent>
              </Card>
              <div className="grid gap-4">
                <Stat icon={Users} label="Total Students" value={college.total_students.toLocaleString("en-IN")} />
                <Stat icon={GraduationCap} label="Courses Indexed" value={`${college.courses.length}`} />
                <Stat icon={Building2} label="Streams Covered" value={streamSummary.join(", ")} />
                <Stat icon={Map} label="Campus Size" value={`${college.campus_size_acres} acres`} />
                <Stat icon={Building2} label="Accreditation" value={college.accreditation} />
                <Stat icon={GraduationCap} label="International Students" value={`${college.international_students_pct}%`} />
              </div>
            </div>
          </TabsContent>
          <TabsContent value="courses">
            <div className="mb-4 flex flex-wrap gap-2">
              <Badge variant="secondary">{college.courses.length} courses indexed</Badge>
              {streamSummary.map((stream) => <Badge key={stream} variant="outline">{stream}</Badge>)}
            </div>
            <CourseTable courses={college.courses} />
          </TabsContent>
          <TabsContent value="placements">
            <div className="grid gap-4">
              <div className="grid gap-4 md:grid-cols-4">
                <Stat label="Highest Package" value={formatInr(college.highest_salary_inr)} />
                <Stat label="Median Package" value={formatInr(college.median_salary_inr)} />
                <Stat label="Placement" value={`${college.avg_placement_pct}%`} />
                <Stat label="Research Score" value={`${college.research_output_score}/100`} />
              </div>
              <PlacementChart college={college} />
              <Card><CardContent className="flex flex-wrap gap-2 pt-0">{college.top_recruiters.map((item) => <Badge key={item} variant="secondary">{item}</Badge>)}</CardContent></Card>
            </div>
          </TabsContent>
          <TabsContent value="admissions">
            <div className="grid gap-4 lg:grid-cols-2">
              <Card><CardHeader><CardTitle>Application Process</CardTitle></CardHeader><CardContent className="text-muted-foreground"><ol className="list-decimal pl-5 leading-8"><li>Confirm eligibility and exam score requirements.</li><li>Prepare marksheets, scorecards, SOP, LORs, resume, and passport if abroad.</li><li>Submit round-one application before {new Date(college.courses[0].application_deadline_round1).toLocaleDateString("en-IN")}.</li><li>Track interview and scholarship deadlines.</li></ol></CardContent></Card>
              <Card><CardHeader><CardTitle>Documents Checklist</CardTitle></CardHeader><CardContent className="grid gap-2 text-sm">{["10th/12th marksheets", "Entrance scorecards", "SOP", "LOR", "Resume", "Passport for abroad", "Financial documents"].map((item) => <label key={item} className="flex items-center gap-2"><input type="checkbox" /> {item}</label>)}</CardContent></Card>
            </div>
          </TabsContent>
          <TabsContent value="campus">
            <div className="grid gap-4 md:grid-cols-3">
              <Stat icon={Home} label="Hostel" value={college.hostel_available ? "Available" : "Not available"} />
              <Stat label="Hostel Fee" value={formatInr(college.hostel_fee_annual_inr)} />
              <Stat label="Facilities" value="Labs, Library, Sports, Cafeteria, Clubs" />
            </div>
          </TabsContent>
          <TabsContent value="reviews">
            <div className="grid gap-4 md:grid-cols-2">
              {college.reviews.map((review) => (
                <Card key={review.author}>
                  <CardHeader><CardTitle>{review.author}</CardTitle></CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    <div className="mb-3 font-medium text-foreground">{review.program} | Overall {review.rating}/5</div>
                    <p>{review.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="sources">
            <SourceCard sources={college.source_links} summary={college.verification_summary} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function Stat({ label, value, icon: Icon }: { label: string; value: string; icon?: React.ComponentType }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-3 pt-0">
        {Icon && <span className="grid size-10 place-items-center rounded-lg bg-muted"><Icon /></span>}
        <div>
          <div className="text-sm text-muted-foreground">{label}</div>
          <div className="metric-number font-semibold text-ec-navy">{value}</div>
        </div>
      </CardContent>
    </Card>
  );
}
