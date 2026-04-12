"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { PageHero } from "@/components/marketing/page-hero";
import { AiDisclaimer } from "@/components/ai/ai-disclaimer";
import { CheckCircle, ShieldCheck, Clock, FileWarning } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export default function FreeCaseEvaluation() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API submission
    setTimeout(() => {
      router.push("/thank-you");
    }, 1500);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex-1">
        <PageHero
          eyebrow="Initial Assessment"
          title="Free Case Evaluation"
          subtitle="Tell us about your situation. Our intake team and AI system will review your details to verify if we are the best firm to handle your matter."
          breadcrumbs={[{ label: "Case Evaluation" }]}
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-12 gap-12">
            
            {/* The Form Content */}
            <div className="lg:col-span-8">
              <Card className="border-border shadow-sm">
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-8">
                    
                    {/* Section 1 */}
                    <div className="space-y-4">
                      <h3 className="font-serif text-xl font-bold border-b border-border pb-2">1. Your Details</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">First Name</label>
                          <Input placeholder="John" required />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Last Name</label>
                          <Input placeholder="Doe" required />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Email Address</label>
                          <Input type="email" placeholder="john@example.com" required />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Phone Number</label>
                          <Input type="tel" placeholder="(555) 000-0000" required />
                        </div>
                      </div>
                    </div>

                    {/* Section 2 */}
                    <div className="space-y-4">
                      <h3 className="font-serif text-xl font-bold border-b border-border pb-2">2. Subject Matter</h3>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Primary Legal Issue</label>
                        <Select required>
                          <SelectTrigger>
                            <SelectValue placeholder="Select practice area" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="personal_injury">Personal Injury</SelectItem>
                            <SelectItem value="corporate">Corporate & M&A</SelectItem>
                            <SelectItem value="litigation">Commercial Litigation</SelectItem>
                            <SelectItem value="family">Family Law</SelectItem>
                            <SelectItem value="other">Other / Not Sure</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Brief Description of What Happened</label>
                        <Textarea 
                          className="min-h-[150px]" 
                          placeholder="Please provide the date of the incident, injuries incurred, or businesses involved. Do not include sensitive financial account numbers."
                          required 
                        />
                      </div>
                    </div>

                    {/* Section 3 */}
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3 p-4 bg-secondary/20 rounded-md border border-border/50">
                        <Checkbox id="terms" required className="mt-1" />
                        <label htmlFor="terms" className="text-sm text-muted-foreground leading-relaxed">
                          <strong>No Attorney-Client Relationship:</strong> I understand that submitting this form does not create an attorney-client relationship. The information provided will keep strictly confidential for evaluation purposes.
                        </label>
                      </div>
                    </div>

                    <AiDisclaimer variant="minimal" className="mt-4" />

                    <Button type="submit" size="lg" className="h-12 w-full text-base font-semibold" disabled={isSubmitting}>
                      {isSubmitting ? "Submitting Evaluation..." : "Submit Secure Evaluation"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* The Trust Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-secondary/10 p-6 rounded-xl border border-border/50">
                <h4 className="font-serif text-xl font-bold mb-4">What Happens Next?</h4>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                    <div>
                      <p className="font-medium text-sm">Secure Submission</p>
                      <p className="text-xs text-muted-foreground mt-1">Your details are end-to-end encrypted and completely confidential.</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <FileWarning className="h-5 w-5 text-primary shrink-0" />
                    <div>
                      <p className="font-medium text-sm">AI Intake Review</p>
                      <p className="text-xs text-muted-foreground mt-1">Our AI system QualifyAI scans your facts to match you with the exact right partner immediately.</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Clock className="h-5 w-5 text-primary shrink-0" />
                    <div>
                      <p className="font-medium text-sm">24-Hour Response</p>
                      <p className="text-xs text-muted-foreground mt-1">If accepted, a member of our legal team will reach out to schedule an official consultation or call.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h4 className="font-bold text-sm uppercase tracking-widest text-muted-foreground mb-4">Prefer to call?</h4>
                <p className="text-2xl font-serif font-bold text-foreground mb-1">1-800-LEXOS-LAW</p>
                <p className="text-sm text-muted-foreground mb-4">Our intake lines are open 24/7.</p>
                <Button variant="outline" asChild className="w-full">
                  <a href="tel:18005550199">Call Now</a>
                </Button>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
