import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { counselingServices, serviceStages } from "@/lib/counseling-services";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Counseling Services",
  description: "End-to-end counseling services for profile evaluation, applications, documents, tests, scholarships, loans, visa, and pre-departure support.",
};

const priorityClass = {
  essential: "bg-ec-accent text-white",
  recommended: "bg-ec-warning text-white",
  optional: "bg-muted text-foreground",
};

export default function ServicesPage() {
  return (
    <div className="container-page py-8">
      <section className="mb-8 grid gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div>
          <Badge className="mb-3 bg-ec-navy text-white">Counseling operating system</Badge>
          <h1 className="font-heading text-4xl font-bold text-ec-navy md:text-5xl">Everything a study counselor does, organized as workflows</h1>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            EduCounsel now maps the full counseling journey: profile evaluation, course shortlisting, applications, SOP/LOR/resume, tests, scholarships, loans, offer decisions, visa, housing, insurance, forex, pre-departure, and community support.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 lg:justify-end">
          <Link href="/counselor" className="inline-flex h-9 items-center gap-2 rounded-lg bg-ec-accent px-3 text-sm font-medium text-white hover:bg-ec-accent/90">Start counseling <ArrowRight data-icon="inline-end" /></Link>
          <Link href="/search" className="inline-flex h-9 items-center rounded-lg border bg-background px-3 text-sm font-medium hover:bg-muted">Explore courses</Link>
        </div>
      </section>

      <section className="mb-8 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        {serviceStages.map((stage) => {
          const Icon = stage.icon;
          return (
            <Card key={stage.id} className="rounded-lg">
              <CardHeader className="gap-2">
                <div className="grid size-9 place-items-center rounded-lg bg-ec-navy text-white"><Icon /></div>
                <CardTitle className="text-base">{stage.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{stage.summary}</CardContent>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {counselingServices.map((service) => {
          const Icon = service.icon;
          return (
            <Card key={service.id} className="rounded-lg">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div className="grid size-10 place-items-center rounded-lg bg-ec-highlight text-white"><Icon /></div>
                  <Badge className={priorityClass[service.priority]}>{service.priority}</Badge>
                </div>
                <CardTitle>{service.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{service.summary}</p>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div>
                  <div className="text-sm font-semibold text-ec-navy">Deliverables</div>
                  <ul className="mt-2 grid gap-2 text-sm text-muted-foreground">
                    {service.deliverables.slice(0, 4).map((item) => (
                      <li key={item} className="flex gap-2"><CheckCircle2 className="mt-0.5 shrink-0 text-ec-success" /> {item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-sm font-semibold text-ec-navy">Automation in EduCounsel</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {service.automationIdeas.map((item) => <Badge key={item} variant="secondary">{item}</Badge>)}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
