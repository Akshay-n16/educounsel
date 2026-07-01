"use client";

import { useState } from "react";
import { Download, Loader2, Save } from "lucide-react";
import type { CounselorResult, QuestionnaireAnswers } from "@/types/questionnaire";
import { counselingServices } from "@/lib/counseling-services";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { QuestionnaireStep } from "@/components/counselor/QuestionnaireStep";
import { AIResultCard } from "@/components/counselor/AIResultCard";

const totalSteps = 10;
const studyAreas = ["Engineering & Technology", "Business & Management", "Science & Research", "Medicine & Health", "Law", "Design & Architecture", "Arts & Humanities", "Commerce & Finance"];
const locations = ["India only", "USA", "UK", "Canada", "Australia", "Germany", "Singapore", "Open to anywhere"];
const exams = ["JEE Main", "JEE Advanced", "CAT", "GMAT", "GRE", "SAT", "IELTS", "TOEFL", "NEET", "CLAT", "CUET", "None yet"];
const goals = ["High salary / Financial security", "Research & Academia", "Entrepreneurship", "Government / Public sector", "Creative field", "Social impact / NGO", "Settle abroad", "Return to India after studies"];
const defaultPriorities = ["College Brand/Reputation", "Course Quality", "Placement Record", "Low Fees", "Campus Life", "Research Opportunities", "International Exposure", "Location"];
const titles = ["Basic Info", "Course Preference", "Location Preference", "Budget", "Entrance Exams", "Career Goals", "Priorities", "Support Services", "AI Analysis", "Results"];

export function CounselorFlow() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({ priorities: defaultPriorities });
  const [result, setResult] = useState<CounselorResult | null>(null);
  const [loading, setLoading] = useState(false);

  function update(key: keyof QuestionnaireAnswers, value: string | string[] | Record<string, string>) {
    setAnswers((current) => ({ ...current, [key]: value }));
  }

  function toggle(key: keyof QuestionnaireAnswers, value: string) {
    const selected = (answers[key] as string[] | undefined) || [];
    update(key, selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value]);
  }

  async function analyze() {
    setLoading(true);
    setStep(9);
    const response = await fetch("/api/counselor/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(answers),
    });
    const data = await response.json();
    setResult(data);
    setLoading(false);
    setStep(10);
  }

  async function downloadPdf() {
    if (!result) return;
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    doc.text("EduCounsel AI Counselor Report", 14, 18);
    doc.setFontSize(10);
    doc.text(result.analysis.slice(0, 900), 14, 32, { maxWidth: 180 });
    doc.text("Top Picks: " + result.top_picks.map((pick) => pick.college_name).join(", "), 14, 115, { maxWidth: 180 });
    doc.save("educounsel-report.pdf");
  }

  if (step === 9 && loading) {
    return (
      <QuestionnaireStep step={9} total={totalSteps} title="Analyzing your profile...">
        <div className="flex min-h-72 flex-col items-center justify-center gap-4 text-center">
          <Loader2 className="animate-spin text-ec-accent" />
          <p className="max-w-md text-muted-foreground">Matching your profile against course goals, budget, entrance exams, deadlines, scholarships, placements, visa needs, document readiness, and counseling support.</p>
        </div>
      </QuestionnaireStep>
    );
  }

  if (step === 10 && result) {
    return (
      <div className="grid gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-heading text-4xl font-bold text-ec-navy">Your Counseling Results</h1>
            <p className="mt-2 text-muted-foreground">A personalized course shortlist and support roadmap based on your responses.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => localStorage.setItem("educounsel:counselor-result", JSON.stringify(result))}><Save data-icon="inline-start" /> Save My Results</Button>
            <Button onClick={downloadPdf}><Download data-icon="inline-start" /> Download PDF Report</Button>
          </div>
        </div>
        <AIResultCard result={result} />
      </div>
    );
  }

  return (
    <QuestionnaireStep step={step} total={totalSteps} title={titles[step - 1]}>
      <div className="grid gap-5">
        {step === 1 && (
          <FieldGroup>
            <Field><FieldLabel>Name</FieldLabel><Input value={answers.name || ""} onChange={(event) => update("name", event.target.value)} /></Field>
            <Field><FieldLabel>Current education level</FieldLabel><OptionRow values={["10th", "12th", "Undergraduate", "Working Professional"]} selected={answers.educationLevel} onPick={(value) => update("educationLevel", value)} /></Field>
            <Field><FieldLabel>Graduation stream</FieldLabel><OptionRow values={["Science (PCM)", "Science (PCB)", "Commerce", "Arts", "Engineering", "Other"]} selected={answers.stream} onPick={(value) => update("stream", value)} /></Field>
            <div className="grid gap-3 md:grid-cols-3"><Input placeholder="10th marks %" onChange={(e) => update("marks10", e.target.value)} /><Input placeholder="12th marks %" onChange={(e) => update("marks12", e.target.value)} /><Input placeholder="Bachelors GPA" onChange={(e) => update("bachelorsGpa", e.target.value)} /></div>
          </FieldGroup>
        )}
        {step === 2 && (
          <FieldGroup>
            <CheckGrid items={studyAreas} selected={answers.studyAreas || []} onToggle={(value) => toggle("studyAreas", value)} />
            <Field><FieldLabel>Preferred degree</FieldLabel><OptionRow values={["UG", "PG", "PhD"]} selected={answers.degree} onPick={(value) => update("degree", value)} /></Field>
            <Input placeholder="Specific specialization interest" onChange={(e) => update("specialization", e.target.value)} />
            <Input placeholder="Work experience years, if any" onChange={(e) => update("workExperience", e.target.value)} />
          </FieldGroup>
        )}
        {step === 3 && (
          <FieldGroup>
            <CheckGrid items={locations} selected={answers.locations || []} onToggle={(value) => toggle("locations", value)} />
            <Field><FieldLabel>Preferred city type</FieldLabel><OptionRow values={["Metro", "Tier-2 city", "No preference"]} selected={answers.cityType} onPick={(value) => update("cityType", value)} /></Field>
            <Input placeholder="Specific Indian state/region" onChange={(e) => update("indiaRegion", e.target.value)} />
            <Field><FieldLabel>Willing to relocate for hostel?</FieldLabel><OptionRow values={["Yes", "No"]} selected={answers.hostel} onPick={(value) => update("hostel", value)} /></Field>
          </FieldGroup>
        )}
        {step === 4 && (
          <FieldGroup>
            <OptionRow values={["Under ₹5 Lakhs", "₹5-15 Lakhs", "₹15-30 Lakhs", "₹30-60 Lakhs", "₹60L-1 Crore", "Above ₹1 Crore", "$20,000-$50,000", "$50,000-$100,000", "$100,000-$200,000", "Above $200,000"]} selected={answers.budget} onPick={(value) => update("budget", value)} />
            <Field><FieldLabel>Looking for scholarships?</FieldLabel><OptionRow values={["Yes", "No"]} selected={answers.scholarships} onPick={(value) => update("scholarships", value)} /></Field>
            <Field><FieldLabel>Open to education loans?</FieldLabel><OptionRow values={["Yes", "No"]} selected={answers.loans} onPick={(value) => update("loans", value)} /></Field>
          </FieldGroup>
        )}
        {step === 5 && (
          <FieldGroup>
            <CheckGrid items={exams} selected={answers.examsTaken || []} onToggle={(value) => toggle("examsTaken", value)} />
            <Textarea placeholder="Scores/percentiles for selected exams" onChange={(e) => update("examScores", { notes: e.target.value })} />
            <Textarea placeholder="Exams planning to take in next 6 months" onChange={(e) => update("examsPlanned", e.target.value)} />
          </FieldGroup>
        )}
        {step === 6 && (
          <FieldGroup>
            <CheckGrid items={goals} selected={answers.goals || []} onToggle={(value) => toggle("goals", value)} />
            <Field><FieldLabel>Expected salary after graduation</FieldLabel><OptionRow values={["₹5-10 LPA", "₹10-20 LPA", "₹20-50 LPA", "₹50L+", "$60K-$100K", "$100K+"]} selected={answers.expectedSalary} onPick={(value) => update("expectedSalary", value)} /></Field>
          </FieldGroup>
        )}
        {step === 7 && (
          <div className="grid gap-2">
            {(answers.priorities || defaultPriorities).map((priority, index, list) => (
              <div key={priority} className="flex items-center justify-between rounded-lg border bg-white p-3">
                <span><strong>{index + 1}.</strong> {priority}</span>
                <div className="flex gap-1">
                  <Button variant="outline" size="sm" disabled={index === 0} onClick={() => update("priorities", move(list, index, index - 1))}>Up</Button>
                  <Button variant="outline" size="sm" disabled={index === list.length - 1} onClick={() => update("priorities", move(list, index, index + 1))}>Down</Button>
                </div>
              </div>
            ))}
          </div>
        )}
        {step === 8 && (
          <FieldGroup>
            <p className="text-sm leading-6 text-muted-foreground">Select the counseling services you want included in your roadmap. Core profile, shortlist, application, document, offer, and visa support will still be planned when relevant.</p>
            <CheckGrid
              items={counselingServices.map((service) => service.title)}
              selected={(answers.requestedServices || []).map((id) => counselingServices.find((service) => service.id === id)?.title || id)}
              onToggle={(title) => {
                const service = counselingServices.find((item) => item.title === title);
                if (service) toggle("requestedServices", service.id);
              }}
            />
          </FieldGroup>
        )}
        <div className="flex justify-between pt-2">
          <Button variant="outline" disabled={step === 1} onClick={() => setStep((value) => Math.max(1, value - 1))}>Back</Button>
          {step < 8 ? <Button onClick={() => setStep((value) => value + 1)}>Continue</Button> : <Button className="bg-ec-accent hover:bg-ec-accent/90" onClick={analyze}>Analyze Profile</Button>}
        </div>
      </div>
    </QuestionnaireStep>
  );
}

function OptionRow({ values, selected, onPick }: { values: string[]; selected?: string; onPick: (value: string) => void }) {
  return <div className="flex flex-wrap gap-2">{values.map((value) => <Button key={value} type="button" variant={selected === value ? "default" : "outline"} onClick={() => onPick(value)}>{value}</Button>)}</div>;
}

function CheckGrid({ items, selected, onToggle }: { items: string[]; selected: string[]; onToggle: (value: string) => void }) {
  return (
    <div className="grid gap-2 md:grid-cols-2">
      {items.map((item) => (
        <label key={item} className="flex items-center gap-2 rounded-lg border bg-white p-3 text-sm">
          <Checkbox checked={selected.includes(item)} onCheckedChange={() => onToggle(item)} />
          {item}
        </label>
      ))}
    </div>
  );
}

function move(list: string[], from: number, to: number) {
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}
