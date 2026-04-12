import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Database, Search, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function KnowledgeModule() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">AI Knowledge Base CRUD</h2>
          <p className="text-muted-foreground">Manage the proprietary firm documents used to ground LexOS Copilots via Retrieval-Augmented Generation (RAG).</p>
        </div>
        <Button className="flex items-center gap-2">
          <Upload className="h-4 w-4" /> Index Vector Document
        </Button>
      </div>

       <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5 text-primary" /> Indexed Firm Precedent
            </CardTitle>
            <CardDescription>
              Any document uploaded here will instantly become searchable by AI Case Assistants firm-wide.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-secondary/10 border border-border/50 rounded-lg">
                <div>
                  <h4 className="font-bold text-sm">2024_Successful_Summary_Judgments.pdf</h4>
                  <p className="text-xs text-muted-foreground mt-1">Chunked and vector-embedded. Accessible by: All Lawyers.</p>
                </div>
                <Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10">Delete Hash</Button>
              </div>

               <div className="flex items-center justify-between p-4 bg-secondary/10 border border-border/50 rounded-lg">
                <div>
                  <h4 className="font-bold text-sm">Intellectual_Property_Defense_Strategies.docx</h4>
                  <p className="text-xs text-muted-foreground mt-1">Chunked and vector-embedded. Accessible by: IP Department.</p>
                </div>
                <Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10">Delete Hash</Button>
              </div>
            </div>
          </CardContent>
        </Card>

    </div>
  );
}
