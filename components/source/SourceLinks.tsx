import { ExternalLink, ShieldCheck, TriangleAlert } from "lucide-react";
import type { DataQuality, EvidenceSource } from "@/types/source";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function QualityBadge({ quality }: { quality: DataQuality }) {
  if (quality === "verified") {
    return <Badge className="gap-1 bg-ec-success text-white"><ShieldCheck /> Verified</Badge>;
  }

  if (quality === "partial") {
    return <Badge className="gap-1 bg-ec-warning text-white"><TriangleAlert /> Partial</Badge>;
  }

  return <Badge variant="outline" className="gap-1"><TriangleAlert /> Representative</Badge>;
}

export function SourceLinks({ sources }: { sources: EvidenceSource[] }) {
  if (!sources.length) {
    return <p className="text-sm text-muted-foreground">No verified source attached yet.</p>;
  }

  return (
    <div className="grid gap-3">
      {sources.map((source) => (
        <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="rounded-lg border bg-white p-3 transition-colors hover:bg-muted">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="font-medium text-ec-highlight">{source.label}</div>
              <div className="mt-1 text-xs text-muted-foreground">{source.publisher} | {source.source_type.replace("_", " ")} | accessed {source.accessed_at}</div>
            </div>
            <ExternalLink className="shrink-0" />
          </div>
          {source.notes && <p className="mt-2 text-sm text-muted-foreground">{source.notes}</p>}
        </a>
      ))}
    </div>
  );
}

export function SourceCard({ sources, summary }: { sources: EvidenceSource[]; summary?: string }) {
  return (
    <Card>
      <CardHeader><CardTitle>Data Sources</CardTitle></CardHeader>
      <CardContent className="grid gap-4">
        {summary && <p className="rounded-lg bg-muted p-3 text-sm leading-6 text-muted-foreground">{summary}</p>}
        <SourceLinks sources={sources} />
      </CardContent>
    </Card>
  );
}
