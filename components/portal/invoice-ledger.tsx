"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { deleteInvoiceAction, updateInvoiceAction } from "@/lib/actions";
import type { Invoice } from "@/lib/data";
import { calculateInvoiceTotal } from "@/lib/invoice";
import { ExternalLink, Pencil, Trash2 } from "lucide-react";

const STATUS_STYLES: Record<Invoice["status"], string> = {
  draft: "text-muted-foreground border-border bg-secondary/20",
  sent: "text-blue-500 border-blue-500/30 bg-blue-500/10",
  paid: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
  overdue: "text-rose-500 border-rose-500/30 bg-rose-500/10",
  cancelled: "text-muted-foreground border-border line-through opacity-60",
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

function formatDate(dateStr: string | null) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function toDateInputValue(date: string | null) {
  if (!date) return "";
  const normalized = new Date(date);
  if (Number.isNaN(normalized.getTime())) return "";
  return normalized.toISOString().slice(0, 10);
}

export function InvoiceLedger({ invoices, canManage }: { invoices: Invoice[]; canManage: boolean }) {
  const [activeInvoice, setActiveInvoice] = useState<Invoice | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Invoice | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [status, setStatus] = useState<Invoice["status"]>("draft");
  const [subtotal, setSubtotal] = useState(0);
  const [taxAmount, setTaxAmount] = useState(0);
  const [dueDate, setDueDate] = useState("");
  const [notes, setNotes] = useState("");

  const total = useMemo(() => calculateInvoiceTotal(subtotal, taxAmount), [subtotal, taxAmount]);

  const startEdit = (invoice: Invoice) => {
    setActiveInvoice(invoice);
    setStatus(invoice.status);
    setSubtotal(Number(invoice.subtotal));
    setTaxAmount(Number(invoice.tax_amount));
    setDueDate(toDateInputValue(invoice.due_date));
    setNotes(invoice.notes ?? "");
  };

  const onSave = async () => {
    if (!activeInvoice) return;
    setIsSaving(true);
    try {
      await updateInvoiceAction({
        id: activeInvoice.id,
        status,
        subtotal,
        tax_amount: taxAmount,
        due_date: dueDate || null,
        notes: notes.trim() || null,
      });
      setActiveInvoice(null);
    } catch (error) {
      console.error(error);
      alert("Failed to update invoice.");
    } finally {
      setIsSaving(false);
    }
  };

  const onDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await deleteInvoiceAction(deleteTarget.id);
      setDeleteTarget(null);
    } catch (error) {
      console.error(error);
      alert("Failed to delete invoice.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <div className="divide-y divide-border/50">
        <div className="grid grid-cols-12 gap-2 px-5 py-2.5 bg-secondary/10 text-[10px] font-bold uppercase tracking-widest text-muted-foreground items-center">
          <div className="col-span-2">Invoice #</div>
          <div className="col-span-3">Matter / Client</div>
          <div className="col-span-2">Amount</div>
          <div className="col-span-1">Due</div>
          <div className="col-span-1 text-center">Status</div>
          <div className="col-span-3 text-right">Actions</div>
        </div>

        {invoices.map((inv) => (
          <div
            key={inv.id}
            className="grid grid-cols-12 gap-2 px-5 py-4 items-center hover:bg-secondary/10 transition-colors group"
          >
            <div className="col-span-2">
              <span className="text-xs font-mono font-bold text-muted-foreground group-hover:text-foreground transition-colors">
                {inv.invoice_number}
              </span>
            </div>

            <div className="col-span-3 min-w-0">
              <p className="text-sm font-semibold truncate">{inv.matter_reference ?? inv.client_name}</p>
              <p className="text-[10px] text-muted-foreground truncate">{inv.client_name}</p>
            </div>

            <div className="col-span-2">
              <span className="text-sm font-bold tabular-nums">{formatCurrency(Number(inv.total_amount))}</span>
              {Number(inv.trust_applied) > 0 && (
                <p className="text-[10px] text-emerald-500">-{formatCurrency(Number(inv.trust_applied))} trust</p>
              )}
            </div>

            <div className="col-span-1">
              <span className={`text-[10px] font-medium whitespace-nowrap ${inv.status === "overdue" ? "text-rose-500" : "text-muted-foreground"}`}>
                {formatDate(inv.due_date)}
              </span>
            </div>

            <div className="col-span-1 text-center">
              <Badge variant="outline" className={`text-[9px] capitalize px-2 ${STATUS_STYLES[inv.status]}`}>
                {inv.status}
              </Badge>
            </div>

            <div className="col-span-3 flex justify-end gap-2">
              <Button
                size="sm"
                variant="ghost"
                className="h-8 px-2 text-muted-foreground hover:text-primary hover:bg-primary/10"
                asChild
                title="View Invoice"
              >
                <Link href={`/portal/billing/${inv.id}/print`} target="_blank">
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </Button>

              {canManage && (
                <>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 px-2 text-muted-foreground hover:text-blue-600 hover:bg-blue-500/10"
                    onClick={() => startEdit(inv)}
                    title="Edit Invoice"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 px-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    onClick={() => setDeleteTarget(inv)}
                    title="Delete Invoice"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      <Dialog open={Boolean(activeInvoice)} onOpenChange={(open) => !open && setActiveInvoice(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Invoice</DialogTitle>
            <DialogDescription>
              Update financial values, due date, notes, and status for {activeInvoice?.invoice_number}.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 pt-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Status</label>
              <Select value={status} onValueChange={(value) => setStatus(value as Invoice["status"])}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="sent">Sent</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Subtotal ($)</label>
                <Input
                  type="number"
                  step="0.01"
                  value={subtotal}
                  onChange={(e) => setSubtotal(parseFloat(e.target.value || "0"))}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Tax Amount ($)</label>
                <Input
                  type="number"
                  step="0.01"
                  value={taxAmount}
                  onChange={(e) => setTaxAmount(parseFloat(e.target.value || "0"))}
                />
              </div>
            </div>

            <div className="text-xs text-muted-foreground">Calculated total: {formatCurrency(total)}</div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Due Date</label>
              <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Notes</label>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Internal or billing notes"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setActiveInvoice(null)}>Cancel</Button>
            <Button onClick={onSave} disabled={isSaving}>{isSaving ? "Saving..." : "Save Changes"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(deleteTarget)} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Invoice</DialogTitle>
            <DialogDescription>
              This permanently deletes {deleteTarget?.invoice_number}. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button variant="destructive" onClick={onDelete} disabled={isDeleting}>
              {isDeleting ? "Deleting..." : "Delete Invoice"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
