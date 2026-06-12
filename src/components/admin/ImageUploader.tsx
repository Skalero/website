import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { IconUpload, IconX, IconPhoto, IconLoader2, IconExternalLink, IconVideo } from "@tabler/icons-react";

interface ImageUploaderProps {
  value: string;
  onChange: (next: string) => void;
  label?: string;
}

function extractYoutubeId(url: string): string | null {
  return (
    url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/)?.[1] ?? null
  );
}

function isVideoUrl(url: string): boolean {
  return /\.(mp4|webm|mov|mpeg|avi)(\?.*)?$/i.test(url) || !!extractYoutubeId(url);
}

export default function ImageUploader({ value, onChange, label }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const upload = useCallback(
    async (file: File) => {
      setUploading(true);
      setError(null);
      try {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body: fd, credentials: "include" });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload fehlgeschlagen");
        onChange(data.url);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Upload fehlgeschlagen");
      } finally {
        setUploading(false);
      }
    },
    [onChange]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      "image/png": [".png"],
      "image/jpeg": [".jpg", ".jpeg"],
      "image/webp": [".webp"],
      "image/svg+xml": [".svg"],
      "image/gif": [".gif"],
      "image/avif": [".avif"],
      "video/mp4": [".mp4"],
      "video/webm": [".webm"],
      "video/quicktime": [".mov"],
    },
    multiple: false,
    disabled: uploading,
    onDrop: (files) => {
      const f = files[0];
      if (f) upload(f);
    },
  });

  const hasMedia = value && (value.startsWith("http") || value.startsWith("/"));
  const isVideo = hasMedia && isVideoUrl(value);
  const ytId = value ? extractYoutubeId(value) : null;
  const ytThumb = ytId ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg` : null;

  return (
    <div className="space-y-3">
      {label && (
        <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
          {label}
        </label>
      )}
      <div
        {...getRootProps()}
        className={`relative cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed transition-all ${
          isDragActive
            ? "border-orange bg-orange/10"
            : uploading
              ? "border-white/10 bg-neutral-900"
              : "border-white/15 bg-neutral-900 hover:border-orange/60 hover:bg-orange/5"
        }`}
      >
        <input {...getInputProps()} />
        {hasMedia ? (
          <div className="relative aspect-[16/9] w-full">
            {ytThumb ? (
              /* YouTube thumbnail preview */
              <img
                src={ytThumb}
                alt="YouTube Vorschau"
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : isVideo ? (
              /* Hosted video preview */
              <video
                src={value}
                className="absolute inset-0 h-full w-full object-cover"
                controls={false}
                muted
                preload="metadata"
              />
            ) : (
              /* Image preview */
              <img
                src={value}
                alt="Vorschau"
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}

            {ytId && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white">
                  YouTube · {ytId}
                </div>
              </div>
            )}

            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/0 opacity-0 transition-all hover:bg-black/65 hover:opacity-100">
              <IconUpload size={22} className="text-white" />
              <span className="text-sm font-semibold text-white">
                {uploading ? "Lädt hoch …" : isVideo ? "Video ersetzen" : "Bild ersetzen"}
              </span>
            </div>
            {uploading && (
              <div className="absolute inset-0 grid place-items-center bg-black/60">
                <IconLoader2 size={24} className="animate-spin text-white" />
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 py-12 text-center text-white/70">
            {uploading ? (
              <>
                <IconLoader2 size={26} className="animate-spin text-orange" />
                <p className="text-sm font-semibold">Datei wird hochgeladen …</p>
              </>
            ) : isDragActive ? (
              <>
                <IconUpload size={26} className="text-orange" />
                <p className="text-sm font-semibold text-orange-light">Hier loslassen</p>
              </>
            ) : (
              <>
                <div className="flex items-center gap-3">
                  <IconPhoto size={26} className="text-white/40" />
                  <IconVideo size={26} className="text-white/40" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    Bild / Video hierher ziehen oder klicken
                  </p>
                  <p className="mt-1 text-xs text-white/55">
                    PNG, JPG, WebP, SVG, MP4, WebM · Bilder max 8 MB · Videos max 200 MB
                  </p>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {error && (
        <p className="rounded-lg bg-red-950/40 px-3 py-2 text-xs text-red-300 ring-1 ring-red-900/40">
          {error}
        </p>
      )}

      <div className="flex items-center gap-2">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="URL einfügen (Bild, Video oder YouTube-Link) …"
          className="h-10 flex-1 rounded-xl border border-white/10 bg-neutral-950 px-3 text-xs text-white placeholder:text-white/30 focus:border-orange/60 focus:outline-none"
        />
        {hasMedia && (
          <>
            <a
              href={value}
              target="_blank"
              rel="noreferrer"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 bg-neutral-950 text-white/60 hover:text-white"
              aria-label="Öffnen"
            >
              <IconExternalLink size={14} />
            </a>
            <button
              type="button"
              onClick={() => onChange("")}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-red-900/50 bg-red-950/30 text-red-300 hover:bg-red-900/40"
              aria-label="Entfernen"
            >
              <IconX size={14} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export function isImageFieldKey(key: string): boolean {
  return /(^|[a-z])(image|photo|logo|avatar|thumbnail|cover|background|picture|src|teamPhoto)(Url|URL)?$/i.test(key);
}

export function isVideoFieldKey(key: string): boolean {
  return /(^|[a-z])(video|youtube|youtubeUrl)(Url|URL)?$/i.test(key) && !key.toLowerCase().includes("title");
}

export function isImageValue(value: string): boolean {
  if (!value) return false;
  if (/\.(png|jpg|jpeg|webp|svg|gif|avif)(\?.*)?$/i.test(value)) return true;
  if (value.includes("blob.vercel-storage")) return true;
  if (value.startsWith("/uploads/")) return true;
  return false;
}
