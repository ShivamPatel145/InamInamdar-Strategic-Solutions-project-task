import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  FileLock2, FileSignature, ShieldCheck, Clock,
  AlertCircle, FolderOpen, FileText, FileImage,
  FileArchive, FileCode, Scale
} from "lucide-react";
import { DocumentUpload } from "@/components/portal/document-upload";
import { DocumentActions } from "@/components/portal/document-actions";
import { getDocuments } from "@/lib/data";
import type { Document } from "@/lib/data";

function formatBytes(bytes: number | null) {
  if (!bytes) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric"
  });
}

function getFileIcon(mimeType: string | null, fileName: string) {
  const ext = fileName.split(".").pop()?.toLowerCase();
  if (mimeType?.includes("image") || ["jpg", "jpeg", "png", "gif", "webp"].includes(ext || "")) {
    return <FileImage className="h-4 w-4 text-blue-400 shrink-0" />;
  }
  if (mimeType?.includes("zip") || ["zip", "rar", "7z", "tar"].includes(ext || "")) {
    return <FileArchive className="h-4 w-4 text-amber-400 shrink-0" />;
  }
  if (["js", "ts", "json", "html", "css", "xml"].includes(ext || "")) {
    return <FileCode className="h-4 w-4 text-purple-400 shrink-0" />;
  }
  return <FileText className="h-4 w-4 text-primary/70 shrink-0" />;
}

export default async function DocumentVaultPage() {
  const documents = await getDocuments();

  const totalSize = documents.reduce((a, d) => a + (d.file_size || 0), 0);
  const privateCount = documents.filter(d => d.is_private).length;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-serif tracking-tight">Secure Document Vault</h1>
          <p className="text-sm text-muted-foreground mt-1">
            End-to-end encrypted file management with version control and e-signature capabilities.
          </p>
        </div>
        <DocumentUpload />
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4">
        <div className="flex items-center gap-3 bg-card border border-border/60 rounded-xl p-4 shadow-sm">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <FileLock2 className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-2xl font-bold">{documents.length}</p>
            <p className="text-xs text-muted-foreground font-medium">Total Files</p>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-card border border-border/60 rounded-xl p-4 shadow-sm">
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
            <ShieldCheck className="h-5 w-5 text-emerald-500" />
          </div>
          <div>
            <p className="text-2xl font-bold">{documents.length - privateCount}</p>
            <p className="text-xs text-muted-foreground font-medium">Verified Files</p>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-card border border-border/60 rounded-xl p-4 shadow-sm">
          <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
            <FolderOpen className="h-5 w-5 text-blue-400" />
          </div>
          <div>
            <p className="text-2xl font-bold">{formatBytes(totalSize)}</p>
            <p className="text-xs text-muted-foreground font-medium">Vault Usage</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3">

        {/* E-Signature Panel */}
        <div className="lg:col-span-1 space-y-4">
          <Card className="border-amber-500/30 bg-gradient-to-b from-amber-500/5 to-transparent shadow-sm">
            <CardHeader className="pb-3 border-b border-amber-500/20">
              <CardTitle className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-amber-600">
                <FileSignature className="h-4 w-4" /> Requires Signature
              </CardTitle>
              <CardDescription className="text-xs">Documents pending your e-signature.</CardDescription>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
              <div className="rounded-lg border border-border bg-background p-4 shadow-sm space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
                    <FileSignature className="h-4 w-4 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Retainer Agreement Update</p>
                    <p className="text-xs text-muted-foreground">v2 — 128 KB</p>
                    <Badge className="mt-1 h-4 text-[9px] bg-amber-500/10 text-amber-600 border-transparent shadow-none uppercase">
                      Due Oct 15, 2026
                    </Badge>
                  </div>
                </div>
                <Button size="sm" className="w-full bg-amber-600 hover:bg-amber-500 text-white font-semibold gap-2 transition-colors">
                  <Scale className="h-3.5 w-3.5" /> Review & Sign
                </Button>
              </div>

              <div className="flex flex-col items-center justify-center py-6 rounded-lg border-2 border-dashed border-border/40 text-center">
                <AlertCircle className="h-5 w-5 text-muted-foreground/40 mb-2" />
                <p className="text-xs text-muted-foreground">No other pending signatures.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Live Document Vault Table */}
        <div className="lg:col-span-2">
          <Card className="shadow-sm border-border/60 h-full">
            <CardHeader className="pb-3 border-b border-border bg-secondary/5">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                  <FileLock2 className="h-4 w-4" /> Vault Files
                </CardTitle>
                <Badge variant="outline" className="text-[10px] font-mono">{documents.length} files</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {documents.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mb-4">
                    <FolderOpen className="h-8 w-8 text-muted-foreground/40" />
                  </div>
                  <h3 className="font-semibold font-serif text-lg mb-1">Vault is Empty</h3>
                  <p className="text-sm text-muted-foreground max-w-xs">
                    No documents have been added to this matter yet. Upload a file to get started.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-border/50">
                  {/* Table Header */}
                  <div className="grid grid-cols-12 gap-2 px-5 py-2.5 bg-secondary/10 text-[10px] font-bold uppercase tracking-widest text-muted-foreground items-center">
                    <div className="col-span-5">Filename</div>
                    <div className="col-span-1 text-center">Ver.</div>
                    <div className="col-span-2">Size</div>
                    <div className="col-span-2">Added</div>
                    <div className="col-span-2 text-right">Actions</div>
                  </div>

                  {/* Document Rows */}
                  {documents.map((doc: Document) => (
                    <div
                      key={doc.id}
                      className="grid grid-cols-12 gap-2 px-5 py-3.5 items-center hover:bg-secondary/10 transition-colors group min-w-0"
                    >
                      {/* Filename */}
                      <div className="col-span-5 flex items-center gap-2 min-w-0">
                        {doc.is_private
                          ? <Clock className="h-4 w-4 text-amber-400 shrink-0" />
                          : <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                        }
                        {getFileIcon(doc.mime_type, doc.name)}
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate" title={doc.name}>{doc.name}</p>
                          <p className="text-[10px] text-muted-foreground truncate">
                            {doc.is_private ? "Pending Review" : "Verified Secure"}
                          </p>
                        </div>
                      </div>

                      {/* Version */}
                      <div className="col-span-1 text-center">
                        <Badge variant="outline" className="text-[10px] font-mono">v{doc.version}</Badge>
                      </div>

                      {/* Size */}
                      <div className="col-span-2 text-xs text-muted-foreground tabular-nums">
                        {formatBytes(doc.file_size)}
                      </div>

                      {/* Date */}
                      <div className="col-span-2 text-[10px] text-muted-foreground/70 tabular-nums whitespace-nowrap">
                        {formatDate(doc.created_at)}
                      </div>

                      {/* Actions */}
                      <div className="col-span-2 flex justify-end">
                        <DocumentActions
                          storagePath={doc.storage_path}
                          fileName={doc.name}
                          mimeType={doc.mime_type}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
