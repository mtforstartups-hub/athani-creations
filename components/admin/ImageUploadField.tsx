"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Loader2, Upload } from "lucide-react";
import { getAssetUrl } from "@/lib/media";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  preset: "card" | "alt" | "banner";
}

export function ImageUploadField({
  label,
  value,
  onChange,
  preset,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [metaNote, setMetaNote] = useState<string | null>(null);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    setMetaNote(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("preset", preset);

      const response = await fetch("/api/admin/media", {
        method: "POST",
        body: formData,
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        url?: string;
        sizeBytes?: number;
        width?: number;
        height?: number;
        error?: string;
      };

      if (!response.ok || !payload.ok || !payload.url) {
        setError(payload.error ?? "Upload failed.");
        return;
      }

      onChange(payload.url);
      if (payload.sizeBytes && payload.width && payload.height) {
        setMetaNote(
          `Saved WebP · ${payload.width}×${payload.height} · ${(payload.sizeBytes / 1024).toFixed(1)} KB`
        );
      }
    } catch {
      setError("Network error while uploading image.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="rounded-sm border border-gold/25 bg-sand/35 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-espresso">
          {label}
        </p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center gap-1.5 rounded-sm border border-gold/45 bg-ivory px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-espresso transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold disabled:opacity-60"
        >
          {uploading ? (
            <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
          ) : (
            <Upload className="h-3 w-3" aria-hidden="true" />
          )}
          <span>{uploading ? "Optimising..." : "Upload"}</span>
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        onChange={handleFileChange}
        className="hidden"
      />

      <div
        className={`relative mt-3 w-full overflow-hidden rounded-sm border border-gold/20 bg-sand ${
          preset === "banner" ? "aspect-[16/9]" : "aspect-square"
        }`}
      >
        {value ? (
          <Image
            src={getAssetUrl(value)}
            alt={label}
            fill
            sizes="320px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-espresso-muted">
            No image selected
          </div>
        )}
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="/images/products/..."
        aria-label={`${label} URL`}
        className="mt-2.5 w-full rounded-sm border border-gold/30 bg-white px-2.5 py-1.5 font-mono text-[11px] text-espresso focus:border-gold focus:outline-none"
      />

      {metaNote && (
        <p className="mt-1.5 text-[10px] font-medium text-teal">{metaNote}</p>
      )}
      {error && (
        <p className="mt-1.5 text-[10px] font-medium text-terracotta">{error}</p>
      )}
    </div>
  );
}
