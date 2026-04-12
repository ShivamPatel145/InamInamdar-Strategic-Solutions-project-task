import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileLock2, UploadCloud, Download, Eye, FileSignature, ShieldCheck, Clock, AlertCircle } from "lucide-react";
import { DocumentUpload } from "@/components/portal/document-upload";
import { getDocuments } from "@/lib/data";
import type { Document } from "@/lib/data";

function formatBytes(bytes: number | null) {
  if (!bytes) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function DocumentVaultPage() {
  const documents = await getDocuments();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Secure Document Vault</h2>
          <p className="text-muted-foreground">Encrypted file management with E-Sign capabilities and version control.</p>
        </div>
        <DocumentUpload />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* E-Sign Pending Panel */}
        <Card className="md:col-span-1 border-amber-500/20 bg-amber-500/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-600">
              <FileSignature className="h-5 w-5" /> Requires Signature
            </CardTitle>
            <CardDescription>Documents awaiting your e-signature.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="p-3 bg-background rounded-lg border border-border shadow-sm">
              <p className="text-sm font-bold">Retainer Agreement Update</p>
              <p className="text-xs text-muted-foreground mb-3">Due: Oct 15, 2026</p>
              <Button size="sm" className="w-full bg-amber-600 hover:bg-amber-700 text-white">
                Review & Sign
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Live Document Vault */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileLock2 className="h-5 w-5 text-primary" /> Vault Files
              <Badge variant="outline" className="ml-2 text-xs">{documents.length} files</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {documents.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-border/60 rounded-xl">
                <AlertCircle className="h-8 w-8 text-muted-foreground mb-3 opacity-40" />
                <p className="text-sm font-medium text-muted-foreground">No documents uploaded yet.</p>
                <p className="text-xs text-muted-foreground mt-1">Your secure files will appear here.</p>
              </div>
            ) : (
              <div className="rounded-md border">
                <div className="grid grid-cols-12 gap-2 p-3 bg-secondary/40 border-b border-border text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  <div className="col-span-5">Filename</div>
                  <div className="col-span-2 text-center">Version</div>
                  <div className="col-span-2">Size</div>
                  <div className="col-span-3 text-right">Actions</div>
                </div>
                <div className="divide-y divide-border">
                  {documents.map((doc: Document) => (
                    <div key={doc.id} className="grid grid-cols-12 gap-2 p-3 items-center hover:bg-secondary/10 transition-colors">
                      <div className="col-span-5 flex items-center gap-2">
                        {doc.is_private
                          ? <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
                          : <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                        }
                        <span className="text-sm font-medium truncate" title={doc.name}>{doc.name}</span>
                      </div>
                      <div className="col-span-2 text-center">
                        <Badge variant="outline" className="text-[10px]">v{doc.version}</Badge>
                      </div>
                      <div className="col-span-2 text-xs text-muted-foreground">
                        {formatBytes(doc.file_size)}
                      </div>
                      <div className="col-span-3 flex justify-end gap-1">
                        <Button size="icon" variant="ghost" className="h-7 w-7" title="Preview">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-7 w-7" title="Download">
                          <Download className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
