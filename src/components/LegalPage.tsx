import { IconArrowLeft } from "@tabler/icons-react";
import { useContent } from "../lib/useContent";

type LegalKey = "impressum" | "datenschutz" | "agb";

const TITLES: Record<LegalKey, string> = {
  impressum: "Impressum",
  datenschutz: "Datenschutzerklärung",
  agb: "Allgemeine Geschäftsbedingungen",
};

export default function LegalPage({ slug }: { slug: LegalKey }) {
  const { content } = useContent();
  const body = content.legal[slug] ?? "";

  return (
    <div className="min-h-screen bg-bg text-white">
      <div className="container mx-auto max-w-3xl px-6 py-16 sm:py-24">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
        >
          <IconArrowLeft size={16} />
          Zurück zur Startseite
        </a>

        <h1 className="mt-10 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-tight">
          {TITLES[slug]}
        </h1>

        <article className="mt-10 whitespace-pre-line text-[15px] leading-relaxed text-white/80 sm:text-base">
          {body}
        </article>

        <div className="mt-16 border-t border-white/10 pt-6 text-xs text-muted">
          © {new Date().getFullYear()} {content.brand}
        </div>
      </div>
    </div>
  );
}
