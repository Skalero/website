import { useState } from "react";
import {
  IconCheck,
  IconAlertTriangle,
  IconDeviceFloppy,
  IconLogout,
  IconExternalLink,
  IconDownload,
  IconUpload,
} from "@tabler/icons-react";
import FieldEditor from "./FieldEditor";
import { defaultContent, type SiteContent } from "../../data/content";

const SECTIONS: { key: keyof SiteContent; label: string }[] = [
  { key: "brand", label: "Allgemein" },
  { key: "logoUrl", label: "Logo" },
  { key: "navigation", label: "Navigation" },
  { key: "hero", label: "Hero" },
  { key: "videoSection", label: "Video" },
  { key: "dasProblem", label: "Das Problem" },
  { key: "leistungen", label: "Leistungen" },
  { key: "prozess", label: "Prozess" },
  { key: "ergebnisse", label: "Ergebnisse" },
  { key: "versprechen", label: "Versprechen" },
  { key: "warumWir", label: "Warum Wir" },
  { key: "vergleich", label: "Vergleich" },
  { key: "team", label: "Team" },
  { key: "faq", label: "FAQ" },
  { key: "kontakt", label: "Kontakt" },
  { key: "socials", label: "Socials" },
  { key: "legal", label: "Rechtliches" },
];

interface ContentEditorProps {
  initial: SiteContent;
  onLogout: () => void;
}

export default function ContentEditor({ initial, onLogout }: ContentEditorProps) {
  const [content, setContent] = useState<SiteContent>(initial);
  const [section, setSection] = useState<keyof SiteContent>("hero");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<null | { type: "ok" | "warn" | "error"; msg: string }>(null);

  const updateSection = (key: keyof SiteContent, next: unknown) => {
    setContent({ ...content, [key]: next as never });
    setStatus(null);
  };

  const save = async () => {
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ content }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Speichern fehlgeschlagen");
      if (data.persistent === false) {
        setStatus({
          type: "warn",
          msg: "Gespeichert — auf Vercel allerdings flüchtig. Lade die JSON runter und committe ins Repo für dauerhafte Änderungen.",
        });
      } else {
        setStatus({ type: "ok", msg: "Änderungen gespeichert." });
      }
    } catch (err) {
      setStatus({ type: "error", msg: err instanceof Error ? err.message : "Fehler" });
    } finally {
      setSaving(false);
    }
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "skalero-content.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string);
        setContent({ ...defaultContent, ...parsed });
        setStatus({ type: "ok", msg: 'JSON importiert. Klick auf „Speichern", um zu übernehmen.' });
      } catch {
        setStatus({ type: "error", msg: "Ungültige JSON-Datei." });
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-neutral-950/85 backdrop-blur-xl">
        <div className="container mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="relative grid h-9 w-9 place-items-center rounded-full bg-neutral-950">
              <span
                aria-hidden
                className="absolute inset-0 rounded-full bg-accent-gradient p-[1.5px]"
              >
                <span className="block h-full w-full rounded-full bg-neutral-950" />
              </span>
              <span className="relative font-display text-base text-white">S</span>
            </span>
            <div>
              <p className="font-display text-base tracking-[0.18em] text-white">SKALERO CMS</p>
              <p className="hidden text-[10px] uppercase tracking-[0.2em] text-white/40 sm:block">
                Inhalte verwalten
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 text-xs font-semibold text-white/80 hover:bg-white/10"
            >
              <IconExternalLink size={14} /> Website
            </a>
            <button
              onClick={onLogout}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 text-xs font-semibold text-white/80 hover:bg-white/10"
            >
              <IconLogout size={14} /> Abmelden
            </button>
            <button
              onClick={save}
              disabled={saving}
              className="inline-flex h-9 items-center gap-2 rounded-full bg-accent-gradient px-4 text-xs font-semibold text-white shadow-[0_10px_30px_-10px_rgba(234,88,12,0.6)] disabled:opacity-50"
            >
              <IconDeviceFloppy size={14} />
              {saving ? "Speichern …" : "Speichern"}
            </button>
          </div>
        </div>

        <div className="container mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6">
          <div className="scrollbar-hide flex gap-1 pb-3">
            {SECTIONS.map((s) => {
              const active = section === s.key;
              return (
                <button
                  key={s.key}
                  onClick={() => setSection(s.key)}
                  className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
                    active
                      ? "bg-accent-gradient text-white"
                      : "bg-white/5 text-white/55 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {status && (
        <div className="container mx-auto max-w-7xl px-4 pt-5 sm:px-6">
          <div
            className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
              status.type === "ok"
                ? "border-green-900/40 bg-green-950/40 text-green-200"
                : status.type === "warn"
                  ? "border-amber-900/40 bg-amber-950/40 text-amber-200"
                  : "border-red-900/40 bg-red-950/40 text-red-200"
            }`}
          >
            {status.type === "ok" ? (
              <IconCheck size={18} className="shrink-0" />
            ) : (
              <IconAlertTriangle size={18} className="shrink-0" />
            )}
            <p>{status.msg}</p>
          </div>
        </div>
      )}

      <main className="container mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="rounded-3xl border border-white/10 bg-neutral-900 p-5">
              <p className="font-display text-sm uppercase tracking-[0.22em] text-white">Backup</p>
              <p className="mt-2 text-xs leading-relaxed text-white/55">
                Lade die aktuelle Inhalts-JSON runter oder spiele eine vorhandene wieder ein.
              </p>
              <div className="mt-4 space-y-2">
                <button
                  onClick={exportJson}
                  className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-neutral-950 text-xs font-semibold text-white hover:border-orange/40"
                >
                  <IconDownload size={14} /> JSON exportieren
                </button>
                <label className="block cursor-pointer">
                  <span className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-neutral-950 text-xs font-semibold text-white hover:border-orange/40">
                    <IconUpload size={14} /> JSON importieren
                  </span>
                  <input
                    type="file"
                    accept="application/json"
                    onChange={importJson}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div className="mt-4 rounded-3xl border border-amber-900/30 bg-amber-950/20 p-5">
              <p className="font-display text-xs uppercase tracking-[0.22em] text-amber-300">
                Hinweis Vercel
              </p>
              <p className="mt-2 text-xs leading-relaxed text-amber-100/70">
                Auf Vercel ist das Dateisystem flüchtig. Speichern landet in /tmp und überlebt
                den nächsten Deploy nicht — JSON runterladen + committen für dauerhafte
                Änderungen. Bilder werden zu Vercel Blob hochgeladen (persistent).
              </p>
            </div>
          </aside>

          <div className="lg:col-span-9">
            <div className="rounded-3xl border border-white/10 bg-neutral-900 p-6 sm:p-8">
              <FieldEditor
                value={content[section]}
                onChange={(next) => updateSection(section, next)}
                level={0}
              />
            </div>
          </div>
        </div>

        <div className="sticky bottom-4 mt-8 flex justify-end">
          <button
            onClick={save}
            disabled={saving}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-accent-gradient px-6 text-sm font-semibold text-white shadow-2xl disabled:opacity-50"
          >
            <IconDeviceFloppy size={16} />
            {saving ? "Speichern …" : "Änderungen speichern"}
          </button>
        </div>
      </main>
    </div>
  );
}
