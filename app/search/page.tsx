import type { Metadata } from "next";
import { SearchExperience } from "@/components/search/SearchExperience";

export const metadata: Metadata = {
  title: "Search Colleges",
  description: "Filter and compare colleges by country, stream, fees, rankings, salaries, exams, scholarships, and deadlines.",
};

export default function SearchPage() {
  return <SearchExperience />;
}
