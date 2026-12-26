"use client";

import { useRef, useState } from "react";
import { Camera, Loader2, Trash2 } from "lucide-react";
import { uploadAvatarApi } from "@/lib/api/media";
import { ApiError } from "@/lib/api/client";
import BuilderAvatar from "./BuilderAvatar";

interface AvatarUploadProps {
  name: string;
  value: string;
  onChange: (url: string) => void;
}

const OUTPUT_SIZE = 512;

async function cropAndCompress(file: File): Promise<{ contentType: string; dataBase64: string; preview: string }> {
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const sx = Math.floor((bitmap.width - side) / 2);
  const sy = Math.floor((bitmap.height - side) / 2);
  const canvas = document.createElement("canvas");
  canvas.width = OUTPUT_SIZE;
  canvas.height = OUTPUT_SIZE;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not prepare that image.");
  context.drawImage(bitmap, sx, sy, side, side, 0, 0, OUTPUT_SIZE, OUTPUT_SIZE);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.86));
  if (!blob) throw new Error("Could not prepare that image.");
  const buffer = await blob.arrayBuffer();
  let binary = "";
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return {
    contentType: "image/jpeg",
    dataBase64: btoa(binary),
    preview: URL.createObjectURL(blob),
  };
}

export default function AvatarUpload({ name, value, onChange }: AvatarUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const handleFile = async (file: File | undefined) => {
    if (!file || busy) return;
    setError(null);
    setSaved(false);
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Choose a JPEG, PNG or WebP image.");
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      setError("That image is over 12 MB. Choose a smaller one.");
      return;
    }
    setBusy(true);
    try {
      const prepared = await cropAndCompress(file);
      setPreview(prepared.preview);
      const media = await uploadAvatarApi(prepared.contentType, prepared.dataBase64);
      onChange(media.url);
      setSaved(true);
    } catch (err) {
      setPreview(null);
      setError(err instanceof ApiError ? err.message : "Could not save that picture. Try again.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      <BuilderAvatar
        name={name || "Builder"}
        avatarUrl={preview || value}
        className="h-24 w-24 ring-1 ring-white/15"
        textClassName="text-2xl"
        sizes="96px"
      />
      <div className="min-w-56 flex-1 space-y-2">
        <p className="text-sm font-semibold text-tsl-white">Profile picture</p>
        <p className="text-sm leading-relaxed text-tsl-grey">
          Square crop, saved to your Startup Lens profile and shown across the site.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            disabled={busy}
            onClick={() => inputRef.current?.click()}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-tsl-blue px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0277B6] disabled:opacity-60"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />}
            {busy ? "Saving picture…" : value ? "Change picture" : "Add picture"}
          </button>
          {value && !busy ? (
            <button
              type="button"
              onClick={() => { onChange(""); setPreview(null); setSaved(false); }}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-tsl-surface-border px-4 py-2 text-sm font-medium text-tsl-grey transition-colors hover:text-tsl-white"
            >
              <Trash2 className="h-4 w-4" /> Remove
            </button>
          ) : null}
        </div>
        {saved ? <p role="status" className="text-sm text-emerald-300">Picture saved.</p> : null}
        {error ? <p role="alert" className="text-sm text-red-300">{error}</p> : null}
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          aria-label="Choose profile picture"
          onChange={(event) => void handleFile(event.target.files?.[0])}
        />
      </div>
    </div>
  );
}
