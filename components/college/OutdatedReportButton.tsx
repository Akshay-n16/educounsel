"use client";

import { useState } from "react";
import { Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function OutdatedReportButton({ collegeId }: { collegeId: number }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  async function submit() {
    await fetch("/api/report-outdated", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ collegeId, email, message }),
    });
    setSent(true);
  }

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        <Flag data-icon="inline-start" />
        Is this outdated?
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Report outdated college data</DialogTitle>
          <DialogDescription>Share what looks stale so the dataset can be reviewed.</DialogDescription>
        </DialogHeader>
        {sent ? (
          <p className="rounded-lg bg-muted p-3 text-sm">Thanks. The report was logged locally or in the connected database.</p>
        ) : (
          <div className="flex flex-col gap-3">
            <Input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email (optional)" aria-label="Email" />
            <Textarea value={message} onChange={(event) => setMessage(event.target.value)} placeholder="What should we verify?" aria-label="Report message" />
            <Button onClick={submit}>Submit report</Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
