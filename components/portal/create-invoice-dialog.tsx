"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CreditCard } from "lucide-react";
import { createInvoice } from "@/lib/actions";
import type { Case } from "@/lib/data";

export function CreateInvoiceDialog({ cases }: { cases: Case[] }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      await createInvoice(formData);
      setOpen(false);
    } catch (err) {
      console.error(err);
      alert("Failed to create invoice.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white">
          <CreditCard className="h-4 w-4" /> Generate Invoice
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Generate New Invoice</DialogTitle>
          <DialogDescription>
            Create an official firm invoice. Wait for the record to generate before closing.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold">Select Case / Matter</label>
            <select name="case_id" required className="w-full h-10 px-3 bg-secondary/20 border border-border rounded-md text-sm">
              <option value="">-- Select Active Case --</option>
              {cases.map(c => (
                <option key={c.id} value={c.id}>{c.case_number} - {c.title}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Subtotal ($)</label>
              <Input name="subtotal" type="number" step="0.01" required placeholder="0.00" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Tax Amount ($)</label>
              <Input name="tax_amount" type="number" step="0.01" defaultValue="0" required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold">Due Date</label>
            <Input name="due_date" type="date" required />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold">Line Items / Notes</label>
            <Textarea name="notes" placeholder="Legal drafting, consultation hours, etc." />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={loading}>{loading ? "Saving..." : "Generate Invoice"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
