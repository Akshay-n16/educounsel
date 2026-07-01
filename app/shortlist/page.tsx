import type { Metadata } from "next";
import { ShortlistExperience } from "@/components/shortlist/ShortlistExperience";

export const metadata: Metadata = {
  title: "Shortlist",
  description: "View saved college and course shortlists, add notes, export PDF, and share a link.",
};

export default function ShortlistPage() {
  return <div className="container-page py-8"><ShortlistExperience /></div>;
}
