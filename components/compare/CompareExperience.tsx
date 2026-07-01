"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Bot } from "lucide-react";
import { colleges as allColleges } from "@/lib/sample-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CompareTable } from "@/components/college/CompareTable";

export function CompareExperience({ initialIds }: { initialIds: number[] }) {
  const [ids] = useState(() => {
    if (initialIds.length || typeof window === "undefined") return initialIds;
    return JSON.parse(localStorage.getItem("educounsel:compare") || "[]") as number[];
  });
  const [advice, setAdvice] = useState("");
  const colleges = useMemo(() => allColleges.filter((college) => ids.includes(college.id)).slice(0, 3), [ids]);

  async function askClaude() {
    const response = await fetch(`/api/compare?ids=${ids.join(",")}`);
    const data = await response.json();
    setAdvice(data.advice);
  }

  if (colleges.length < 2) {
    return (
      <Card className="mx-auto max-w-2xl">
        <CardHeader><CardTitle>Add at least two colleges to compare</CardTitle></CardHeader>
        <CardContent className="flex flex-col gap-4 text-muted-foreground">
          <p>Use the search page compare checkbox to select up to three colleges.</p>
          <Link href="/search" className="inline-flex h-9 w-fit items-center rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground">Go to search</Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-4xl font-bold text-ec-navy">Compare Colleges</h1>
          <p className="mt-2 text-muted-foreground">Side-by-side decision table for up to three colleges.</p>
        </div>
        <Button onClick={askClaude} className="bg-ec-accent hover:bg-ec-accent/90"><Bot data-icon="inline-start" /> Which is better for me?</Button>
      </div>
      <CompareTable colleges={colleges} />
      {advice && <Card><CardHeader><CardTitle>AI Comparison Guidance</CardTitle></CardHeader><CardContent className="leading-7 text-muted-foreground">{advice}</CardContent></Card>}
    </div>
  );
}
