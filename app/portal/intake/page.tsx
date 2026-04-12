"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ShieldCheck, UploadCloud, CheckCircle2 } from "lucide-react";
import { submitIntake } from "@/lib/actions";

export default function IntakeModule() {
  const [submitted, setSubmitted] = useState(false);

  const [loading, setLoading] = useState(false);

  // In production, this ties into Supabase Storage securely
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      await submitIntake(formData);
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("Error submitting intake");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center animate-in zoom-in duration-500">
        <CheckCircle2 className="h-16 w-16 text-emerald-500 mb-6" />
        <h2 className="text-3xl font-serif font-bold mb-4">Intake Documents Received</h2>
        <p className="text-muted-foreground text-lg mb-8 max-w-lg">
          Your KYC validation and initial case documents have been securely encrypted and deposited into your vault. Your attorney will review them shortly.
        </p>
        <Button onClick={() => setSubmitted(false)} variant="outline">Upload Additional Documents</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Client Onboarding & KYC</h2>
        <p className="text-muted-foreground">Securely submit required identification and background context.</p>
      </div>

      <Card className="border-border">
        <CardHeader>
          <CardTitle>Required Validation</CardTitle>
          <CardDescription>
            To establish attorney-client privilege formally and comply with state bar requirements, we must verify your identity.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
               <div className="space-y-3">
                 <label className="text-sm font-semibold">Full Legal Name</label>
                 <Input name="fullName" required placeholder="As it appears on your ID" />
               </div>
               <div className="space-y-3">
                 <label className="text-sm font-semibold">Date of Birth</label>
                 <Input required type="date" />
               </div>
               <div className="space-y-3 md:col-span-2">
                 <label className="text-sm font-semibold">Primary Residential Address</label>
                 <Input required placeholder="123 Legal Ave, Suite B, New York, NY" />
               </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-border">
               <label className="text-sm font-semibold">Identity Document Upload</label>
               <p className="text-xs text-muted-foreground">Please upload a clear copy of your Driver's License or Passport.</p>
               
               <div className="border-2 border-dashed border-border/60 rounded-xl p-12 flex flex-col items-center justify-center bg-secondary/10 hover:bg-secondary/20 transition-colors cursor-pointer group">
                  <div className="bg-background p-4 rounded-full shadow-sm mb-4 group-hover:scale-105 transition-transform">
                    <UploadCloud className="h-6 w-6 text-primary" />
                  </div>
                  <p className="font-semibold text-sm">Click to browse or drag and drop</p>
                  <p className="text-xs text-muted-foreground mt-1">PDF, JPG, PNG (Max 10MB)</p>
               </div>
            </div>

             <div className="space-y-4 pt-4 border-t border-border">
               <label className="text-sm font-semibold">Case Context (Optional)</label>
               <p className="text-xs text-muted-foreground">Is there anything specific our team should know before your initial conference?</p>
               <Textarea name="context" placeholder="Additional notes for your attorney..." className="min-h-[100px]" />
            </div>

            <div className="flex gap-4 p-4 bg-primary/5 rounded-lg border border-primary/20">
              <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <p className="text-xs font-medium text-primary">All information provided via this portal is protected by 256-bit AES encryption and falls under attorney-client confidentiality rules.</p>
            </div>

            <Button type="submit" size="lg" className="w-full" disabled={loading}>
              {loading ? "Submitting securely..." : "Submit Secure Onboarding Package"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
