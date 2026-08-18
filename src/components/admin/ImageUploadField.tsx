"use client";

import { useRef, useState, type DragEvent } from "react";
import { UploadCloudIcon } from "@/components/icons";

export default function ImageUploadField({
  label,
  fileFieldName,
  urlFieldName,
  initialUrl,
}: {
  label: string;
  fileFieldName: string;
  urlFieldName: string;
  initialUrl?: string | null;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(initialUrl ?? null);
  const [urlValue, setUrlValue] = useState(initialUrl ?? "");
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const applyFile = (file: File | undefined) => {
    if (!file) return;
    setFileName(file.name);
    setPreview(URL.createObjectURL(file));
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && fileInputRef.current) {
      const dt = new DataTransfer();
      dt.items.add(file);
      fileInputRef.current.files = dt.files;
      applyFile(file);
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-xs text-ink/60 block">{label}</label>

      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        role="button"
        tabIndex={0}
        className={`group relative aspect-[4/5] max-w-[220px] flex flex-col items-center justify-center gap-2 border-2 border-dashed cursor-pointer overflow-hidden transition-colors bg-cream-soft ${
          dragOver ? "border-ink" : "border-line hover:border-ink/50"
        }`}
      >
        {preview ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/40 transition-colors flex items-center justify-center">
              <span className="text-cream text-xs tracking-wide uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                Change
              </span>
            </div>
          </>
        ) : (
          <>
            <UploadCloudIcon className="w-7 h-7 text-ink/30" />
            <p className="text-xs text-ink/40 text-center px-4">Click or drag an image here</p>
          </>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        name={fileFieldName}
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        onChange={(e) => applyFile(e.target.files?.[0])}
      />
      {fileName && <p className="text-[11px] text-ink/50 truncate max-w-[220px]">{fileName}</p>}

      <button
        type="button"
        onClick={() => setShowUrlInput((v) => !v)}
        className="text-[11px] text-ink/40 hover:text-ink underline underline-offset-2"
      >
        {showUrlInput ? "Hide URL field" : "Or paste an image URL instead"}
      </button>
      {showUrlInput ? (
        <input
          name={urlFieldName}
          value={urlValue}
          onChange={(e) => {
            setUrlValue(e.target.value);
            setPreview(e.target.value || null);
            setFileName(null);
          }}
          placeholder="https://..."
          className="w-full max-w-[220px] border border-line px-3 py-2 text-xs focus:outline-none focus:border-ink"
        />
      ) : (
        <input type="hidden" name={urlFieldName} value={urlValue} />
      )}
    </div>
  );
}
