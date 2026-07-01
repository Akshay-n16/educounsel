import type { Metadata } from "next";
import { CounselorFlow } from "@/components/counselor/CounselorFlow";

export const metadata: Metadata = {
  title: "AI Counselor",
  description: "Answer a guided education counseling questionnaire and get personalized college recommendations.",
};

export default function CounselorPage() {
  return (
    <div className="container-page py-8">
      <div className="mx-auto max-w-5xl">
        <CounselorFlow />
      </div>
    </div>
  );
}
