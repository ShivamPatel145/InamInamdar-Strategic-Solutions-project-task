"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Eye, Download, Loader2, FileX } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface DocumentActionsProps {
  storagePath: string;
  fileName: string;
  mimeType: string | null;
}

export function DocumentActions({ storagePath, fileName, mimeType }: DocumentActionsProps) {
  const [loadingType, setLoadingType] = useState<"view" | "download" | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const supabase = createClient();

  const getSignedUrl = async (expiresIn = 3600): Promise<string> => {
    const { data, error } = await supabase.storage
      .from("vault")
      .createSignedUrl(storagePath, expiresIn);

    if (error) {
      // "Object not found" means the file metadata is seeded but the actual
      // file was never uploaded to Supabase Storage.
      if (error.message?.toLowerCase().includes("not found") || error.message?.toLowerCase().includes("object")) {
        setUnavailable(true);
        throw new Error("FILE_NOT_IN_STORAGE");
      }
      throw new Error(error.message);
    }

    if (!data?.signedUrl) throw new Error("Failed to generate URL");
    return data.signedUrl;
  };

  const handleView = async () => {
    setLoadingType("view");
    try {
      const url = await getSignedUrl(3600);
      window.open(url, "_blank", "noopener,noreferrer");
    } catch (err: any) {
      if (err.message !== "FILE_NOT_IN_STORAGE") {
        console.error(err);
        alert("Could not open document. Please try again.");
      }
    } finally {
      setLoadingType(null);
    }
  };

  const handleDownload = async () => {
    setLoadingType("download");
    try {
      const url = await getSignedUrl(60);
      const response = await fetch(url);
      if (!response.ok) throw new Error("Download fetch failed");
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch (err: any) {
      if (err.message !== "FILE_NOT_IN_STORAGE") {
        console.error(err);
        alert("Could not download document. Please try again.");
      }
    } finally {
      setLoadingType(null);
    }
  };

  // File record exists in DB but was never uploaded to Storage (e.g. seeded demo data)
  if (unavailable) {
    return (
      <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground/60 font-medium mr-1">
        <FileX className="h-3.5 w-3.5" />
        <span>Not in Storage</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1">
      <Button
        size="sm"
        variant="ghost"
        className="h-8 px-3 gap-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all"
        onClick={handleView}
        disabled={loadingType !== null}
        title="Preview document"
      >
        {loadingType === "view" ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Eye className="h-3.5 w-3.5" />
        )}
        <span className="hidden sm:inline">View</span>
      </Button>

      <Button
        size="sm"
        variant="ghost"
        className="h-8 px-3 gap-1.5 text-xs text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
        onClick={handleDownload}
        disabled={loadingType !== null}
        title="Download document"
      >
        {loadingType === "download" ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Download className="h-3.5 w-3.5" />
        )}
        <span className="hidden sm:inline">Download</span>
      </Button>
    </div>
  );
}
