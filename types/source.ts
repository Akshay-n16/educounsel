export type EvidenceSource = {
  label: string;
  url: string;
  publisher: string;
  source_type: "official_page" | "official_pdf" | "nirf_pdf" | "ranking_page" | "brochure" | "third_party";
  accessed_at: string;
  academic_year?: string;
  confidence?: number;
  field_coverage?: string[];
  notes?: string;
};

export type DataQuality = "verified" | "partial" | "representative";
