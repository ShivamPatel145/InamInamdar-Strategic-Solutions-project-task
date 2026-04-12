"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CalendarClock } from "lucide-react";
import { createHearing } from "@/lib/actions";
import type { Case } from "@/lib/data";

export function CreateHearingDialog({ cases }: { cases: Case[] }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      await createHearing(formData);
      setOpen(false);
    } catch (err) {
      console.error(err);
      alert("Failed to schedule hearing.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
          <CalendarClock className="h-4 w-4" /> Schedule Event
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Schedule Firm Event & Hearing</DialogTitle>
          <DialogDescription>
            Add a deposition, trial date, or hearing to the global firm calendar.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold">Select Case / Matter</label>
            <select name="case_id" required className="w-full h-10 px-3 bg-secondary/20 border border-border rounded-md text-sm">
              <option value="">-- Assosiate with Case --</option>
              {cases.map(c => (
                <option key={c.id} value={c.id}>{c.case_number} - {c.title}</option>
              ))}
            </select>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Event Title</label>
              <Input name="title" required placeholder="Motion to Dismiss" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Event Type</label>
              <select name="type" required className="w-full h-10 px-3 bg-secondary/20 border border-border rounded-md text-sm">
                <option value="hearing">Hearing</option>
                <option value="deposition">Deposition</option>
                <option value="deadline">Deadline</option>
                <option value="filing">Filing</option>
                <option value="trial">Trial</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Date & Time</label>
              {/* Using native datetime-local for precise scheduling */}
              <Input name="scheduled_at" type="datetime-local" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Location (Optional)</label>
              <Input name="location" placeholder="Courtroom 4B / Zoom" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold">Internal Notes / Prep</label>
            <Textarea name="notes" placeholder="Any context the assigned lawyer needs before attending..." />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={loading}>{loading ? "Scheduling..." : "Add to Calendar"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
