"use client";

import { useId, useRef, useState } from "react";
import { BUCKET, getBrowserClient } from "@/lib/supabase/browser";
import type { Field } from "./schema";

/* ------------------------------------------------------------------ */
/*  Uploads                                                            */
/* ------------------------------------------------------------------ */

const MAX_SIDE = 2000; // px — certificates stay sharp, phone photos shrink a lot

/** Shrinks big photos to max 2000px WebP before upload (keeps storage + page weight small). */
async function shrink(file: File): Promise<Blob> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const out = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/webp", 0.86));
    return out && out.size < file.size ? out : file;
  } catch {
    return file;
  }
}

/** Uploads a file to the Supabase "portfolio" bucket and returns its public URL. */
export async function uploadFile(file: File, folder: string): Promise<string> {
  const supabase = getBrowserClient();
  const blob = await shrink(file);
  const base = file.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "file";
  const ext = blob.type === "image/webp" ? "webp" : (file.name.split(".").pop() ?? "bin").toLowerCase();
  const path = `${folder}/${Date.now()}-${base}.${ext}`;
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, blob, { contentType: blob.type || file.type, cacheControl: "31536000", upsert: false });
  if (error) throw new Error(error.message);
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

/* ------------------------------------------------------------------ */
/*  Small building blocks                                              */
/* ------------------------------------------------------------------ */

const input =
  "w-full rounded-lg border border-line bg-ink px-3 py-2.5 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

function Thumb({ src, onRemove, label }: { src: string; onRemove?: () => void; label?: string }) {
  return (
    <div className="group relative h-28 w-36 shrink-0 overflow-hidden rounded-lg border border-line bg-ink">
      {/* eslint-disable-next-line @next/next/no-img-element -- admin preview of any URL */}
      <img src={src} alt="" className="h-full w-full object-cover" />
      {label && <span className="absolute left-1.5 top-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[10px]">{label}</span>}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-black/70 text-white opacity-0 transition hover:bg-brand group-hover:opacity-100"
          aria-label="Remove image"
        >
          ×
        </button>
      )}
    </div>
  );
}

function UploadButton({
  folder,
  accept,
  multiple,
  onUploaded,
  label,
}: {
  folder: string;
  accept: string;
  multiple?: boolean;
  onUploaded: (urls: string[]) => void;
  label: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const pick = async (files: FileList | null) => {
    if (!files?.length) return;
    setError(null);
    const urls: string[] = [];
    try {
      let n = 0;
      for (const f of Array.from(files)) {
        setBusy(`Uploading ${++n}/${files.length}…`);
        urls.push(await uploadFile(f, folder));
      }
      onUploaded(urls);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
      if (urls.length) onUploaded(urls);
    } finally {
      setBusy(null);
      if (ref.current) ref.current.value = "";
    }
  };

  return (
    <div>
      <input ref={ref} type="file" accept={accept} multiple={multiple} hidden onChange={(e) => pick(e.target.files)} />
      <button
        type="button"
        disabled={!!busy}
        onClick={() => ref.current?.click()}
        className="grid h-28 w-36 shrink-0 place-items-center rounded-lg border border-dashed border-brand/50 bg-brand/5 px-2 text-center text-xs text-brand transition hover:bg-brand/10 disabled:opacity-60"
      >
        {busy ?? (
          <span>
            <span className="block text-2xl leading-none">+</span>
            {label}
          </span>
        )}
      </button>
      {error && <p className="mt-1 max-w-xs text-xs text-red-400">{error}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  One form field                                                     */
/* ------------------------------------------------------------------ */

export function FieldInput({
  field,
  value,
  onChange,
  folder,
}: {
  field: Field;
  value: unknown;
  onChange: (v: unknown) => void;
  folder: string;
}) {
  const id = useId();
  const set = (v: string) => onChange(field.nullable && v.trim() === "" ? null : v);
  const text = typeof value === "string" ? value : value == null ? "" : String(value);
  const list = Array.isArray(value) ? (value as string[]) : [];

  let control: React.ReactNode;
  switch (field.type) {
    case "textarea":
      control = <textarea id={id} rows={4} className={input} value={text} placeholder={field.placeholder} onChange={(e) => set(e.target.value)} />;
      break;
    case "number":
      control = (
        <input id={id} type="number" className={input} value={text} onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))} />
      );
      break;
    case "select":
      control = (
        <select id={id} className={input} value={text} onChange={(e) => onChange(e.target.value)}>
          {field.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      );
      break;
    case "lines":
      control = (
        <textarea
          id={id}
          rows={4}
          className={input}
          value={list.join("\n")}
          placeholder="One per line"
          onChange={(e) => onChange(e.target.value.split("\n"))}
          onBlur={(e) => onChange(e.target.value.split("\n").map((s) => s.trim()).filter(Boolean))}
        />
      );
      break;
    case "tags":
      control = (
        <input
          id={id}
          className={input}
          defaultValue={list.join(", ")}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value.split(",").map((s) => s.trim()).filter(Boolean))}
        />
      );
      break;
    case "image":
    case "file":
      control = (
        <div className="space-y-2">
          <div className="flex flex-wrap items-start gap-3">
            {text && field.type === "image" && <Thumb src={text} onRemove={() => onChange(field.nullable ? null : "")} />}
            {text && field.type === "file" && (
              <a href={text} target="_blank" rel="noreferrer" className="grid h-28 w-36 place-items-center rounded-lg border border-line bg-ink px-2 text-center text-xs text-brand underline">
                Open current file
              </a>
            )}
            <UploadButton
              folder={folder}
              accept={field.type === "image" ? "image/*" : "application/pdf,image/*"}
              label={text ? "Replace" : field.type === "image" ? "Upload image" : "Upload file"}
              onUploaded={(urls) => onChange(urls[0])}
            />
          </div>
          <input className={`${input} text-xs`} value={text} placeholder="…or paste a link" onChange={(e) => set(e.target.value)} />
        </div>
      );
      break;
    case "images":
      control = (
        <div className="flex flex-wrap items-start gap-3">
          {list.map((src, i) => (
            <div key={src + i} className="space-y-1">
              <Thumb src={src} label={i === 0 ? "Cover" : `${i + 1}`} onRemove={() => onChange(list.filter((_, j) => j !== i))} />
              {list.length > 1 && (
                <div className="flex justify-center gap-1 text-xs">
                  <button type="button" disabled={i === 0} className="rounded px-2 py-0.5 text-muted hover:text-white disabled:opacity-30"
                    onClick={() => { const a = [...list]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; onChange(a); }}>◀</button>
                  <button type="button" disabled={i === list.length - 1} className="rounded px-2 py-0.5 text-muted hover:text-white disabled:opacity-30"
                    onClick={() => { const a = [...list]; [a[i + 1], a[i]] = [a[i], a[i + 1]]; onChange(a); }}>▶</button>
                </div>
              )}
            </div>
          ))}
          <UploadButton folder={folder} accept="image/*" multiple label="Add images" onUploaded={(urls) => onChange([...list, ...urls])} />
        </div>
      );
      break;
    default:
      control = (
        <input id={id} type={field.type === "url" ? "url" : "text"} className={input} value={text} placeholder={field.placeholder ?? (field.type === "url" ? "https://" : "")} onChange={(e) => set(e.target.value)} />
      );
  }

  return (
    <div className={field.wide ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted">
        {field.label}
        {field.required && <span className="text-brand"> *</span>}
      </label>
      {control}
      {field.hint && <p className="mt-1.5 text-xs text-white/40">{field.hint}</p>}
    </div>
  );
}
