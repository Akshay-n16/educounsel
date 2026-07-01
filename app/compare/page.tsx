import type { Metadata } from "next";
import { CompareExperience } from "@/components/compare/CompareExperience";

export const metadata: Metadata = {
  title: "Compare Colleges",
  description: "Compare up to three colleges side by side across ranking, fees, salary, placement, admissions, hostel, and scholarships.",
};

export default async function ComparePage({ searchParams }: { searchParams: Promise<{ ids?: string }> }) {
  const params = await searchParams;
  const ids = (params.ids || "").split(",").map(Number).filter(Boolean);
  return <div className="container-page py-8"><CompareExperience initialIds={ids} /></div>;
}
