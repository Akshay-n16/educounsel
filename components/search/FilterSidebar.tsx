"use client";

import { countries, degreeTypes, entranceExams, specializations, streams } from "@/lib/sample-data";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel, FieldSet, FieldLegend } from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";

export type SearchFilters = {
  countries: string[];
  streams: string[];
  degrees: string[];
  types: string[];
  exams: string[];
  specializations: string[];
  dataQuality: string[];
  scholarship: boolean;
  verifiedOnly: boolean;
  maxFees: number;
  minSalary: number;
  minPlacement: number;
  ranking: number;
  mode: string[];
};

const collegeTypes = ["IIT", "IIM", "NIT", "Private", "Public", "Deemed", "Autonomous", "Foreign"];
const modes = ["Full-time", "Part-time", "Online", "Hybrid"];

export function defaultFilters(): SearchFilters {
  return { countries: [], streams: [], degrees: [], types: [], exams: [], specializations: [], dataQuality: [], scholarship: false, verifiedOnly: false, maxFees: 25000000, minSalary: 300000, minPlacement: 50, ranking: 500, mode: [] };
}

export function FilterSidebar({ filters, setFilters }: { filters: SearchFilters; setFilters: (filters: SearchFilters) => void }) {
  const toggle = (key: keyof Pick<SearchFilters, "countries" | "streams" | "degrees" | "types" | "exams" | "mode" | "specializations" | "dataQuality">, value: string) => {
    const values = filters[key];
    setFilters({ ...filters, [key]: values.includes(value) ? values.filter((item) => item !== value) : [...values, value] });
  };

  return (
    <aside className="flex flex-col gap-6 rounded-lg border bg-white p-4">
      <FieldSet>
        <FieldLegend>Country</FieldLegend>
        <CheckList items={countries} selected={filters.countries} onToggle={(value) => toggle("countries", value)} />
      </FieldSet>
      <FieldSet>
        <FieldLegend>Stream</FieldLegend>
        <CheckList items={streams} selected={filters.streams} onToggle={(value) => toggle("streams", value)} />
      </FieldSet>
      <FieldSet>
        <FieldLegend>Degree Type</FieldLegend>
        <CheckList items={degreeTypes} selected={filters.degrees} onToggle={(value) => toggle("degrees", value)} />
      </FieldSet>
      <FieldSet>
        <FieldLegend>Specialization</FieldLegend>
        <CheckList items={specializations.slice(0, 16)} selected={filters.specializations} onToggle={(value) => toggle("specializations", value)} />
      </FieldSet>
      <FieldSet>
        <FieldLegend>College Type</FieldLegend>
        <CheckList items={collegeTypes} selected={filters.types} onToggle={(value) => toggle("types", value)} />
      </FieldSet>
      <FieldSet>
        <FieldLegend>Entrance Exam</FieldLegend>
        <CheckList items={entranceExams} selected={filters.exams} onToggle={(value) => toggle("exams", value)} />
      </FieldSet>
      <FieldGroup>
        <Field>
          <FieldLabel>Fees up to {Math.round(filters.maxFees / 100000)}L INR</FieldLabel>
          <Slider value={[filters.maxFees]} min={0} max={10000000} step={100000} onValueChange={(value) => setFilters({ ...filters, maxFees: firstValue(value) })} />
        </Field>
        <Field>
          <FieldLabel>Average salary from {Math.round(filters.minSalary / 100000)}LPA</FieldLabel>
          <Slider value={[filters.minSalary]} min={300000} max={10000000} step={100000} onValueChange={(value) => setFilters({ ...filters, minSalary: firstValue(value) })} />
        </Field>
        <Field>
          <FieldLabel>Placement from {filters.minPlacement}%</FieldLabel>
          <Slider value={[filters.minPlacement]} min={50} max={100} step={1} onValueChange={(value) => setFilters({ ...filters, minPlacement: firstValue(value) })} />
        </Field>
      </FieldGroup>
      <Field orientation="horizontal">
        <Switch checked={filters.scholarship} onCheckedChange={(checked) => setFilters({ ...filters, scholarship: Boolean(checked) })} aria-label="Scholarship available" />
        <FieldLabel>Scholarship Available</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Switch checked={filters.verifiedOnly} onCheckedChange={(checked) => setFilters({ ...filters, verifiedOnly: Boolean(checked), dataQuality: checked ? ["verified"] : filters.dataQuality })} aria-label="Verified data only" />
        <FieldLabel>Verified data only</FieldLabel>
      </Field>
      <FieldSet>
        <FieldLegend>Data Quality</FieldLegend>
        <CheckList items={["verified", "partial", "representative"]} selected={filters.dataQuality} onToggle={(value) => toggle("dataQuality", value)} />
      </FieldSet>
      <FieldSet>
        <FieldLegend>Mode</FieldLegend>
        <CheckList items={modes} selected={filters.mode} onToggle={(value) => toggle("mode", value)} />
      </FieldSet>
    </aside>
  );
}

function firstValue(value: number | readonly number[]) {
  return Array.isArray(value) ? value[0] : value;
}

function CheckList({ items, selected, onToggle }: { items: string[]; selected: string[]; onToggle: (value: string) => void }) {
  return (
    <div className="flex flex-col gap-2">
      {items.map((item) => (
        <label key={item} className="flex items-center gap-2 text-sm">
          <Checkbox checked={selected.includes(item)} onCheckedChange={() => onToggle(item)} />
          {item}
        </label>
      ))}
    </div>
  );
}
