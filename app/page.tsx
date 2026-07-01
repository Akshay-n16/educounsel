import Link from "next/link";
import { ArrowRight, Bot, CheckCircle2, Search, Star } from "lucide-react";
import { colleges } from "@/lib/sample-data";
import { formatInr } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CollegeCard } from "@/components/college/CollegeCard";

const featured = colleges.slice(0, 6);

export default function Home() {
  return (
    <div className="bg-background">
      <section className="bg-ec-navy text-white">
        <div className="container-page grid min-h-[calc(100vh-4rem)] items-center gap-10 py-12 lg:grid-cols-[1fr_0.9fr]">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-5">
              <h1 className="max-w-3xl font-heading text-5xl font-black leading-[1.02] tracking-normal md:text-7xl">
                Find Your Perfect College
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-white/78">
                Compare courses, fees, placements, deadlines, scholarships, and fit across top colleges in India and abroad with one search-first counseling workspace.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/search" className="group rounded-lg border border-white/15 bg-white p-5 text-ec-navy transition-transform hover:-translate-y-1">
                <Search />
                <div className="mt-6 text-2xl font-bold">Search Colleges</div>
                <p className="mt-2 text-sm text-muted-foreground">Filter by country, stream, fees, salaries, entrance exams, deadlines, and ranking.</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ec-accent">Explore results <ArrowRight /></span>
              </Link>
              <Link href="/counselor" className="group rounded-lg border border-white/15 bg-ec-accent p-5 text-white transition-transform hover:-translate-y-1">
                <Bot />
                <div className="mt-6 text-2xl font-bold">Talk to AI Counselor</div>
                <p className="mt-2 text-sm text-white/80">Answer a guided questionnaire and get a warm, practical college action plan.</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">Start questionnaire <ArrowRight /></span>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-6 text-sm text-white/78 md:grid-cols-4">
              {["500+ Colleges", "50+ Countries", "1000+ Courses", "10,000+ Students Helped"].map((stat) => (
                <div key={stat} className="metric-number">{stat}</div>
              ))}
            </div>
          </div>
          <div className="rounded-lg bg-white p-4 text-foreground shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Featured match</p>
                <h2 className="font-heading text-2xl font-bold">Top Picks</h2>
              </div>
              <Badge className="bg-ec-accent text-white">Live shortlist</Badge>
            </div>
            <div className="flex flex-col gap-3">
              {featured.slice(0, 3).map((college) => (
                <CollegeCard key={college.id} college={college} compact />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-heading text-3xl font-bold text-ec-navy">Featured Colleges</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">A quick scan of high-demand institutions with strong outcomes and broad course coverage.</p>
          </div>
          <Link href="/search" className="inline-flex h-8 items-center justify-center rounded-lg border bg-background px-3 text-sm font-medium hover:bg-muted">
            View all colleges
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((college) => (
            <CollegeCard key={college.id} college={college} />
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container-page grid gap-8 lg:grid-cols-3">
          {[
            ["Search smarter", "Use filters that matter: eligibility, budget, deadlines, exams, scholarships, and placement outcomes."],
            ["Compare clearly", "Add up to three colleges and see fees, rankings, recruiters, hostel, and admissions data side by side."],
            ["Counsel with context", "Use AI to translate your academic profile, budget, goals, and priorities into an action plan."],
          ].map(([title, text], index) => (
            <Card key={title}>
              <CardHeader>
                <div className="mb-4 grid size-10 place-items-center rounded-lg bg-ec-navy text-white">{index + 1}</div>
                <CardTitle>{title}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">{text}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-page py-14">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["The filters helped us shortlist realistic options in one weekend.", "Parent, Bengaluru"],
            ["The counselor flow made my SOP and exam timeline less chaotic.", "MBA applicant"],
            ["Compare view showed the fee-to-placement tradeoff immediately.", "Engineering aspirant"],
          ].map(([quote, by]) => (
            <Card key={quote}>
              <CardContent className="flex flex-col gap-4 pt-2">
                <div className="flex text-ec-warning"><Star /><Star /><Star /><Star /><Star /></div>
                <p className="text-base leading-7">{quote}</p>
                <p className="text-sm font-medium text-muted-foreground">{by}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-8 flex items-center gap-2 rounded-lg border bg-white p-4 text-sm text-muted-foreground">
          <CheckCircle2 className="text-ec-success" />
          Salary examples include {formatInr(featured[0].median_salary_inr)} median placement for top-ranked seed profiles.
        </div>
      </section>
    </div>
  );
}
