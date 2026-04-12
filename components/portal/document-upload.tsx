"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { UploadCloud, AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { saveDocumentMetadata } from "@/lib/actions";

type UploadStatus = "idle" | "uploading" | "success" | "error" | "bucket_missing";

export function DocumentUpload() {
  const [status, setStatus] = useState<UploadStatus>("idle");
  const supabase = createClient();

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setStatus("uploading");
    try {
      const fileName = `${Date.now()}-${file.name.replace(/\s+/g, "_")}`;
      const vaultPath = `documents/${fileName}`;

      const { data, error } = await supabase.storage
        .from("vault")
        .upload(vaultPath, file);

      if (error) {
        if (error.message?.toLowerCase().includes("bucket")) {
          setStatus("bucket_missing");
          return;
        }
        throw new Error(error.message);
      }

      await saveDocumentMetadata({
        name: file.name,
        storage_path: vaultPath,
        file_size: file.size,
        mime_type: file.type || "application/octet-stream",
      });

      setStatus("success");
      setTimeout(() => setStatus("idle"), 3000);
      // Refresh the page to show new document
      window.location.reload();

    } catch (err) {
      console.error("Upload failed", err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    } finally {
      if (e.target) e.target.value = "";
    }
  };

  if (status === "bucket_missing") {
    return (
      <div className="flex items-center gap-2 text-xs bg-destructive/10 text-destructive border border-destructive/20 rounded-lg px-4 py-2.5 max-w-xs">
        <AlertTriangle className="h-4 w-4 shrink-0" />
        <span>
          <strong>Storage bucket missing.</strong> Create a bucket named{" "}
          <code className="font-mono bg-destructive/10 px-1 rounded">vault</code>{" "}
          in your Supabase Dashboard → Storage.
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {status === "success" && (
        <span className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium animate-in fade-in">
          <CheckCircle2 className="h-4 w-4" /> Uploaded successfully
        </span>
      )}
      {status === "error" && (
        <span className="flex items-center gap-1.5 text-xs text-destructive font-medium animate-in fade-in">
          <AlertTriangle className="h-4 w-4" /> Upload failed — try again
        </span>
      )}
      <div className="relative">
        <input
          type="file"
          id="file-upload"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          onChange={handleUpload}
          disabled={status === "uploading"}
        />
        <Button
          className="flex items-center gap-2 pointer-events-none"
          disabled={status === "uploading"}
        >
          {status === "uploading" ? (
            <><Loader2 className="h-4 w-4 animate-spin" /> Uploading...</>
          ) : (
            <><UploadCloud className="h-4 w-4" /> Upload Document</>
          )}
        </Button>
      </div>
    </div>
  );
}

