"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { UploadCloud } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { saveDocumentMetadata } from "@/lib/actions";

export function DocumentUpload() {
  const [isUploading, setIsUploading] = useState(false);
  const supabase = createClient();

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const fileName = `${Date.now()}-${file.name.replace(/\s+/g, "_")}`;
      const vaultPath = `documents/${fileName}`;

      const { data, error } = await supabase.storage
        .from("vault")
        .upload(vaultPath, file);

      if (error) {
        throw new Error(error.message);
      }

      // Save metadata in DB
      await saveDocumentMetadata({
        name: file.name,
        storage_path: vaultPath,
        file_size: file.size,
        mime_type: file.type || "application/octet-stream",
      });

    } catch (err) {
      console.error("Upload failed", err);
      alert("Failed to upload document.");
    } finally {
      setIsUploading(false);
      if (e.target) {
        e.target.value = "";
      }
    }
  };

  return (
    <div className="relative">
      <input
        type="file"
        id="file-upload"
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
        onChange={handleUpload}
        disabled={isUploading}
      />
      <Button 
        className="flex items-center gap-2 pointer-events-none"
        disabled={isUploading}
      >
        <UploadCloud className="h-4 w-4" /> 
        {isUploading ? "Uploading..." : "Upload Document"}
      </Button>
    </div>
  );
}
