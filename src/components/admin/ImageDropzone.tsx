"use client";

import { useCallback, useRef, useState } from "react";

type ImageDropzoneProps = {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  helperText?: string;
};

export function ImageDropzone({
  label,
  value,
  onChange,
  helperText,
}: ImageDropzoneProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadFile = useCallback(
    async (file: File) => {
      setUploading(true);
      setError(null);
      try {
        const form = new FormData();
        form.set("file", file);

        const res = await fetch("/api/admin/upload", {
          method: "POST",
          body: form,
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error ?? "Upload failed");
        }

        const data = (await res.json()) as { url: string };
        if (data.url) onChange(data.url);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Upload failed");
      } finally {
        setUploading(false);
      }
    },
    [onChange],
  );

  const onPick = async (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    await uploadFile(file);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <label className="text-sm font-semibold text-ink">{label}</label>
        {uploading && (
          <span className="text-xs font-semibold text-muted">Uploading…</span>
        )}
      </div>

      <div
        className={`rounded-xl2 border border-dashed bg-surface px-4 py-4 transition ${
          dragOver
            ? "border-forest/60 ring-2 ring-forest/15"
            : "border-line"
        }`}
        onDragEnter={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setDragOver(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setDragOver(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setDragOver(false);
        }}
        onDrop={async (e) => {
          e.preventDefault();
          e.stopPropagation();
          setDragOver(false);
          const file = e.dataTransfer.files?.[0];
          if (file) await uploadFile(file);
        }}
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-ink">
              Drag & drop an image, or choose a file
            </p>
            <p className="text-xs text-muted">
              {helperText ?? "PNG/JPG/WebP. Stored under /public/uploads."}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="rounded-xl2 border border-line px-4 py-2 text-sm font-semibold text-slate transition hover:border-forest hover:text-forest"
            >
              Choose file
            </button>
          </div>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => void onPick(e.target.files)}
        />

        <div className="mt-3">
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://... or /uploads/..."
            className="h-11 w-full rounded-xl2 border border-line bg-canvas px-3 text-sm outline-none focus:border-forest"
          />
        </div>

        {error && <p className="mt-2 text-xs font-semibold text-red-600">{error}</p>}
      </div>
    </div>
  );
}
