import { useState } from "react";
import { IconChevronDown, IconChevronRight, IconPlus, IconTrash } from "@tabler/icons-react";
import ImageUploader, { isImageFieldKey, isVideoFieldKey, isImageValue } from "./ImageUploader";

function humanize(key: string): string {
  if (!key) return "";
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase())
    .replace(/Url\b/g, "URL")
    .replace(/Cta\b/gi, "CTA")
    .replace(/Faq\b/gi, "FAQ")
    .trim();
}

const LONG_TEXT_KEYS = [
  "body",
  "subtitle",
  "description",
  "story",
  "paragraph",
  "answer",
  "quote",
  "bio",
  "text",
  "impressum",
  "datenschutz",
  "agb",
  "marquee",
];

function isLongText(key: string, value: string): boolean {
  const k = key.toLowerCase();
  if (LONG_TEXT_KEYS.some((longKey) => k.includes(longKey))) return true;
  return value.length > 90;
}

interface FieldEditorProps {
  value: unknown;
  onChange: (next: unknown) => void;
  fieldKey?: string;
  level?: number;
}

export default function FieldEditor({
  value,
  onChange,
  fieldKey = "",
  level = 0,
}: FieldEditorProps) {
  if (typeof value === "string") {
    if (isImageFieldKey(fieldKey) || isVideoFieldKey(fieldKey) || isImageValue(value)) {
      return <ImageUploader value={value} onChange={onChange as (s: string) => void} />;
    }
    if (isLongText(fieldKey, value)) {
      return (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={Math.max(4, Math.min(20, Math.ceil(value.length / 70)))}
          className="w-full rounded-xl border border-white/10 bg-neutral-950 px-3 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-orange/60 focus:outline-none"
        />
      );
    }
    return (
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-xl border border-white/10 bg-neutral-950 px-3 text-sm text-white placeholder:text-white/30 focus:border-orange/60 focus:outline-none"
      />
    );
  }

  if (typeof value === "number") {
    return (
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-11 w-full rounded-xl border border-white/10 bg-neutral-950 px-3 text-sm text-white focus:border-orange/60 focus:outline-none"
      />
    );
  }

  if (typeof value === "boolean") {
    return (
      <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-white">
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          className="h-4 w-4 rounded border-white/30 bg-neutral-950 text-orange focus:ring-orange"
        />
        Aktiv
      </label>
    );
  }

  if (Array.isArray(value)) {
    return <ArrayEditor items={value} onChange={onChange} fieldKey={fieldKey} level={level} />;
  }

  if (typeof value === "object" && value !== null) {
    return (
      <ObjectEditor obj={value as Record<string, unknown>} onChange={onChange} level={level} />
    );
  }

  return null;
}

function ObjectEditor({
  obj,
  onChange,
  level,
}: {
  obj: Record<string, unknown>;
  onChange: (next: unknown) => void;
  level: number;
}) {
  const containerClass =
    level === 0
      ? "space-y-7"
      : level === 1
        ? "space-y-5 rounded-2xl border border-white/10 bg-neutral-900/60 p-5"
        : "space-y-4 rounded-xl border border-white/10 bg-neutral-950 p-4";

  return (
    <div className={containerClass}>
      {Object.entries(obj).map(([key, val]) => (
        <FieldGroup
          key={key}
          fieldKey={key}
          value={val}
          onChange={(next) => onChange({ ...obj, [key]: next })}
          level={level}
        />
      ))}
    </div>
  );
}

function FieldGroup({
  fieldKey,
  value,
  onChange,
  level,
}: {
  fieldKey: string;
  value: unknown;
  onChange: (next: unknown) => void;
  level: number;
}) {
  const isComplex = Array.isArray(value) || (typeof value === "object" && value !== null);
  const isArray = Array.isArray(value);
  const autoOpen = !isComplex || (level < 2 && !isArray) || level < 1;
  const [open, setOpen] = useState(autoOpen);

  if (!isComplex) {
    return (
      <div className="space-y-2">
        <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-white/50">
          {humanize(fieldKey)}
        </label>
        <FieldEditor value={value} onChange={onChange} fieldKey={fieldKey} level={level + 1} />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-2 text-left"
      >
        {open ? (
          <IconChevronDown size={14} className="text-white/50" />
        ) : (
          <IconChevronRight size={14} className="text-white/50" />
        )}
        <span className="font-display text-sm uppercase tracking-[0.22em] text-white">
          {humanize(fieldKey)}
        </span>
        {Array.isArray(value) && (
          <span className="rounded-full bg-orange/15 px-2 py-0.5 text-[10px] font-semibold text-orange-light">
            {value.length} Einträge
          </span>
        )}
      </button>
      {open && (
        <FieldEditor value={value} onChange={onChange} fieldKey={fieldKey} level={level + 1} />
      )}
    </div>
  );
}

function ArrayEditor({
  items,
  onChange,
  fieldKey,
  level,
}: {
  items: unknown[];
  onChange: (next: unknown[]) => void;
  fieldKey: string;
  level: number;
}) {
  const update = (idx: number, next: unknown) => {
    const copy = [...items];
    copy[idx] = next;
    onChange(copy);
  };
  const remove = (idx: number) => {
    onChange(items.filter((_, i) => i !== idx));
  };
  const add = () => {
    const template = items[0];
    let next: unknown = "";
    if (typeof template === "object" && template !== null && !Array.isArray(template)) {
      next = Object.fromEntries(
        Object.entries(template as Record<string, unknown>).map(([k, v]) => {
          if (typeof v === "string") return [k, ""];
          if (typeof v === "number") return [k, 0];
          if (typeof v === "boolean") return [k, false];
          if (Array.isArray(v)) return [k, []];
          if (typeof v === "object" && v !== null) return [k, JSON.parse(JSON.stringify(v))];
          return [k, ""];
        })
      );
    } else if (typeof template === "number") {
      next = 0;
    } else {
      next = "";
    }
    onChange([...items, next]);
  };

  const isPrimitive = items.every(
    (it) => typeof it === "string" || typeof it === "number" || typeof it === "boolean"
  );

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div
          key={idx}
          className={
            isPrimitive
              ? "flex items-center gap-2"
              : "relative rounded-2xl border border-white/10 bg-neutral-950 p-4"
          }
        >
          {!isPrimitive && (
            <div className="mb-3 flex items-center justify-between">
              <span className="rounded-full bg-orange/15 px-3 py-1 text-xs font-semibold text-orange-light">
                {humanize(fieldKey).replace(/s$/, "")} #{idx + 1}
              </span>
              <button
                type="button"
                onClick={() => remove(idx)}
                className="grid h-8 w-8 place-items-center rounded-full border border-red-900/50 bg-red-950/30 text-red-300 hover:bg-red-900/40"
                aria-label="Eintrag löschen"
              >
                <IconTrash size={14} />
              </button>
            </div>
          )}
          <div className={isPrimitive ? "flex-1" : ""}>
            <FieldEditor
              value={item}
              onChange={(next) => update(idx, next)}
              fieldKey={fieldKey}
              level={level + 1}
            />
          </div>
          {isPrimitive && (
            <button
              type="button"
              onClick={() => remove(idx)}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-red-900/50 bg-red-950/30 text-red-300 hover:bg-red-900/40"
              aria-label="Eintrag löschen"
            >
              <IconTrash size={14} />
            </button>
          )}
        </div>
      ))}
      <button
        type="button"
        onClick={add}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-neutral-950 px-4 py-3 text-sm text-white/80 transition-colors hover:border-orange/40 hover:text-white"
      >
        <IconPlus size={14} /> Eintrag hinzufügen
      </button>
    </div>
  );
}
