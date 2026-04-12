import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileSignature, Sparkles, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DraftingModule() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">DocuLex AI Drafting</h2>
          <p className="text-muted-foreground">Automatically generate first-draft agreements and contracts based on firm precedent.</p>
        </div>
        <Button className="flex items-center gap-2 bg-foreground text-background hover:bg-primary">
          <PlusCircle className="h-4 w-4" /> New Draft
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" /> Generate from Template
            </CardTitle>
            <CardDescription>Select an AI-powered template grounded in your firm's historical successes.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {['Mutual Non-Disclosure Agreement (M&A)', 'Employment Separation Agreement', 'Commercial Lease Addendum'].map((template) => (
              <div key={template} className="flex items-center justify-between p-4 bg-secondary/10 hover:bg-secondary/20 rounded-xl border border-border/50 transition-colors cursor-pointer group">
                  <div>
                    <h4 className="font-bold text-sm text-foreground">{template}</h4>
                    <p className="text-xs text-muted-foreground mt-1 tracking-wide">LexOS Contextual Engine v2</p>
                  </div>
                  <Button variant="outline" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    Draft
                  </Button>
              </div>
            ))}
          </CardContent>
        </Card>

         <Card className="border-border opacity-60 pointer-events-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-muted-foreground">
              <FileSignature className="h-5 w-5" /> Recent Drafts Output
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 border border-border/50 rounded-lg">
                <h4 className="font-bold text-sm">TechCorp_MNDA_Draft1.docx</h4>
                <p className="text-xs text-muted-foreground mt-1">Generated: Today at 2:00 PM</p>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
