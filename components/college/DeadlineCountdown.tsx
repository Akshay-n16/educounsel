import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { daysUntil } from "@/lib/format";

export function DeadlineCountdown({ date }: { date: string }) {
  const days = daysUntil(date);
  const urgent = days < 30;
  const label = days >= 0 ? `${days} days left` : "Deadline passed";

  return (
    <Badge variant={urgent ? "destructive" : "secondary"} className="gap-1">
      <Clock />
      {label}
    </Badge>
  );
}
