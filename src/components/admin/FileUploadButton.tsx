"use client";

import { useState } from "react";
import { Loader2, Upload } from "lucide-react";

interface FileUploadButtonProps {
  label?: string;
  bucket?: "media" | "resources";
  folder?: string;
  accept?: string;
  onUploaded: (result: {
    url: string;
    file_name: string;
    size_bytes: number;
    mime_type: string;
  }) => void;
  className?: string;
}

export function FileUploadButton({
  label = "Upload File",
  bucket = "media",
  folder = "uploads",
  accept = "image/*",
  onUploaded,
  className = "inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50",
}: FileUploadButtonProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("bucket", bucket);
      formData.append("folder", folder);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed");
        return;
      }
      onUploaded({
        url: data.url,
        file_name: data.file_name,
        size_bytes: data.size_bytes,
        mime_type: data.mime_type,
      });
    } catch {
      setError("Network error during upload");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <label className={className}>
        {uploading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Upload className="h-3.5 w-3.5" />
        )}
        {uploading ? "Uploading..." : label}
        <input
          type="file"
          accept={accept}
          onChange={handleFileChange}
          disabled={uploading}
          className="hidden"
        />
      </label>
      {error && <span className="text-[11px] text-red-600">{error}</span>}
    </div>
  );
}
