import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { IconCheck, IconMapPin, IconPhone, IconStar } from "@tabler/icons-react";

const FEATURES = [
  "Mobile-First Design",
  "Lädt in unter 2 Sekunden",
  "Conversion-optimiert",
  "Eigenes CMS",
  "Google-optimiert (SEO)",
  "SSL & DSGVO-konform",
];

export default function ScrollShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const rotateX   = useTransform(scrollYProgress, [0, 0.45], [18, 0]);
  const scale     = useTransform(scrollYProgress, [0, 0.45], [0.82, 1]);
  const opacity   = useTransform(scrollYProgress, [0, 0.10], [0.55, 1]);
  const translateY = useTransform(scrollYProgress, [0, 0.45], [44, 0]);

  return (
    <section ref={containerRef} className="relative section-alt" style={{ height: "200vh" }}>
      <div className="sticky top-0 flex h-[100dvh] flex-col items-center justify-center overflow-hidden px-4 py-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-orange/20 bg-orange/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-orange">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            Was du bekommst
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,5.5vw,4.5rem)] leading-[0.9] text-foreground">
            Eine Website, die für dich{" "}
            <span className="gradient-text">rund um die Uhr arbeitet.</span>
          </h2>
        </motion.div>

        {/* 3D tilting website mockup */}
        <motion.div
          style={{
            rotateX,
            scale,
            opacity,
            y: translateY,
            transformPerspective: 1400,
            transformOrigin: "top center",
          }}
          className="w-full max-w-3xl overflow-hidden rounded-2xl border border-gray-200 shadow-[0_50px_120px_-20px_rgba(0,0,0,0.18)]"
        >
          {/* macOS browser chrome */}
          <div className="flex items-center gap-2 border-b border-gray-200 bg-[#F5F5F5] px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
            <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
            <span className="h-3 w-3 rounded-full bg-[#28C840]" />
            <div className="ml-3 flex flex-1 items-center gap-2 rounded-md border border-gray-200 bg-white px-3 py-1.5 shadow-sm">
              <svg width="10" height="10" viewBox="0 0 20 20" className="shrink-0" fill="none">
                <path d="M10 2a8 8 0 100 16A8 8 0 0010 2z" stroke="#6B7280" strokeWidth="1.5"/>
                <path d="M6 10h8M10 6v8" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span className="text-xs text-gray-400">www.mueller-dach.de</span>
              <div className="ml-auto flex items-center gap-1">
                <svg width="9" height="9" viewBox="0 0 20 20" fill="none">
                  <path d="M17 10a7 7 0 11-14 0 7 7 0 0114 0z" fill="#28C840" fillOpacity="0.8"/>
                </svg>
                <span className="text-[9px] text-gray-400">Sicher</span>
              </div>
            </div>
          </div>

          {/* ── Website content ── */}
          <div className="bg-white">

            {/* Navbar */}
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3">
              <div className="flex items-center gap-2.5">
                {/* Skalero-style triangle logo */}
                <svg width="18" height="16" viewBox="0 0 18 16">
                  <defs>
                    <linearGradient id="mock-logo" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#EA580C" />
                      <stop offset="100%" stopColor="#F97316" />
                    </linearGradient>
                  </defs>
                  <polygon points="9,1 17,15 1,15" fill="url(#mock-logo)" />
                </svg>
                <span className="text-[12px] font-bold tracking-wider text-gray-800">MÜLLER DACH</span>
              </div>
              <div className="hidden items-center gap-5 sm:flex">
                {["Leistungen", "Referenzen", "Über uns"].map(item => (
                  <span key={item} className="text-[11px] text-gray-400 hover:text-gray-600">{item}</span>
                ))}
              </div>
              <div className="rounded-full bg-gradient-to-r from-[#EA580C] to-[#F97316] px-4 py-1.5 text-[11px] font-semibold text-white shadow-[0_4px_14px_-4px_rgba(234,88,12,0.5)]">
                Jetzt anfragen
              </div>
            </div>

            {/* Hero section of the mock website */}
            <div className="grid gap-5 px-5 py-7 sm:grid-cols-2 sm:px-8 sm:py-9">

              {/* Left: text */}
              <div className="flex flex-col justify-center">
                {/* Badge */}
                <div className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-orange/20 bg-orange/8 px-3 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-orange">
                    Dachdeckermeister · München
                  </span>
                </div>

                {/* Heading */}
                <div className="mb-3">
                  <p
                    className="font-display text-[1.45rem] font-bold leading-[0.92] tracking-tight text-gray-900 sm:text-[1.6rem]"
                  >
                    IHR DACH IN
                  </p>
                  <p
                    className="font-display text-[1.45rem] font-bold leading-[0.92] tracking-tight sm:text-[1.6rem]"
                    style={{
                      backgroundImage: "linear-gradient(135deg,#EA580C 30%,#F97316 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    BESTEN HÄNDEN.
                  </p>
                </div>

                {/* Subtitle placeholder */}
                <div className="mb-4 space-y-1.5">
                  <div className="h-2 w-56 rounded-full bg-gray-100" />
                  <div className="h-2 w-44 rounded-full bg-gray-100" />
                </div>

                {/* CTAs */}
                <div className="flex items-center gap-2.5">
                  <div className="cursor-pointer rounded-full bg-gradient-to-r from-[#EA580C] to-[#F97316] px-5 py-2.5 text-[11px] font-semibold text-white shadow-[0_6px_20px_-5px_rgba(234,88,12,0.55)] transition-transform hover:scale-[1.02]">
                    Kostenlos anfragen →
                  </div>
                  <div className="rounded-full border border-gray-200 px-4 py-2.5 text-[11px] text-gray-500">
                    Portfolio
                  </div>
                </div>

                {/* Stars */}
                <div className="mt-4 flex items-center gap-1.5">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <IconStar key={i} size={11} className="fill-orange text-orange" />
                    ))}
                  </div>
                  <span className="text-[10px] text-gray-400">4.9 · 127 Google-Bewertungen</span>
                </div>
              </div>

              {/* Right: photo */}
              <div className="hidden flex-col gap-2 sm:flex">
                <div className="relative flex-1 overflow-hidden rounded-xl border border-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=420&q=78&auto=format&fit=crop"
                    alt="Handwerker"
                    className="h-full w-full object-cover"
                    style={{ minHeight: 140 }}
                    loading="lazy"
                  />
                  {/* Photo badge */}
                  <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1.5 shadow-md backdrop-blur-sm">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                    </span>
                    <span className="text-[10px] font-medium text-gray-700">Jetzt verfügbar</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="flex flex-1 items-center gap-1.5 rounded-lg border border-gray-100 bg-gray-50 px-2.5 py-1.5">
                    <IconMapPin size={11} className="shrink-0 text-orange" />
                    <span className="text-[10px] text-gray-500">München & Umgebung</span>
                  </div>
                  <div className="flex flex-1 items-center gap-1.5 rounded-lg border border-gray-100 bg-gray-50 px-2.5 py-1.5">
                    <IconPhone size={11} className="shrink-0 text-orange" />
                    <span className="text-[10px] text-gray-500">Sofort erreichbar</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats bar */}
            <div className="grid grid-cols-3 border-t border-gray-100 bg-gray-50/70 px-4 py-3">
              {[
                { val: "15+", label: "Jahre Erfahrung" },
                { val: "500+", label: "Projekte" },
                { val: "4.9 ★", label: "Google Score" },
              ].map((s, i) => (
                <div
                  key={s.label}
                  className={`text-center ${i > 0 ? "border-l border-gray-100" : ""}`}
                >
                  <div
                    className="font-display text-[13px] font-bold"
                    style={{ color: "#EA580C" }}
                  >
                    {s.val}
                  </div>
                  <div className="text-[9px] text-gray-400">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Feature chips */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mt-7 flex flex-wrap justify-center gap-2 sm:gap-2.5"
        >
          {FEATURES.map((f) => (
            <span
              key={f}
              className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 py-2 text-xs font-medium text-gray-600 shadow-sm sm:text-sm"
            >
              <IconCheck size={12} className="shrink-0 text-orange" stroke={2.5} />
              {f}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
