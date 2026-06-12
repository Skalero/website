import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { IconPlayerPlayFilled, IconX } from "@tabler/icons-react";
import type { SiteContent } from "../data/content";

interface VideoSectionProps {
  data: SiteContent["videoSection"];
}

function extractYoutubeId(url: string): string | null {
  return (
    url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    )?.[1] ?? null
  );
}

export default function VideoSection({ data }: VideoSectionProps) {
  const [playing, setPlaying] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Light parallax on the thumbnail while scrolling past
  const { scrollYProgress } = useScroll({
    target: playerRef,
    offset: ["start end", "end start"],
  });
  const thumbY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const ytId = extractYoutubeId(data.youtubeUrl);
  const embedSrc = ytId
    ? `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1`
    : data.youtubeUrl;

  const thumbSrc =
    data.thumbnailUrl ||
    (ytId
      ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg`
      : "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80&auto=format&fit=crop");

  return (
    <section
      id="video-section"
      className="relative scroll-mt-24 overflow-hidden bg-bg py-20 sm:py-28"
    >
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-border" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/4 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-orange/6 blur-[80px]"
      />

      <div className="container relative mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-orange/20 bg-orange/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-orange">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            {data.eyebrow}
          </span>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[0.9] tracking-tight text-foreground">
            {data.headline}{" "}
            <span className="gradient-text">{data.headlineOrange}</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-500">
            {data.subtitle}
          </p>
        </motion.div>

        {/* Video player */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-4xl"
        >
          <div ref={playerRef} className="relative overflow-hidden rounded-3xl border border-gray-200 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.14)]">
            <div className="relative aspect-video w-full bg-gray-900">
              {playing ? (
                <>
                  <iframe
                    src={embedSrc}
                    title={data.bottomLabel}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                  <button
                    onClick={() => setPlaying(false)}
                    aria-label="Video schließen"
                    className="absolute right-4 top-4 z-10 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/90"
                  >
                    <IconX size={16} />
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setPlaying(true)}
                  aria-label="Video abspielen"
                  className="group absolute inset-0 cursor-pointer"
                >
                  <motion.img
                    src={thumbSrc}
                    alt={data.bottomLabel}
                    style={reduced ? undefined : { y: thumbY, scale: 1.12 }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/50" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                    <motion.div
                      animate={reduced ? undefined : { scale: [1, 1.06, 1] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                      className="relative grid h-20 w-20 place-items-center rounded-full bg-white shadow-[0_8px_40px_-6px_rgba(0,0,0,0.4)] transition-transform group-hover:scale-105 sm:h-24 sm:w-24"
                    >
                      <span
                        aria-hidden
                        className="absolute inset-0 animate-ping rounded-full bg-white/40"
                      />
                      <IconPlayerPlayFilled size={32} className="ml-1 text-orange" />
                    </motion.div>
                    <span className="rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
                      {data.playLabel}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent px-6 py-6 text-left">
                    <p className="font-display text-xl tracking-tight text-white sm:text-2xl">
                      {data.bottomLabel}
                    </p>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Decorative triangles */}
          <div aria-hidden className="absolute -right-4 -top-4 h-12 w-12 opacity-60">
            <svg viewBox="0 0 50 50" className="h-full w-full">
              <polygon points="25,2 48,45 2,45" fill="#EA580C" opacity="0.7" />
            </svg>
          </div>
          <div aria-hidden className="absolute -bottom-3 -left-3 h-8 w-8 opacity-40">
            <svg viewBox="0 0 50 50" className="h-full w-full">
              <polygon points="25,2 48,45 2,45" fill="none" stroke="#EA580C" strokeWidth="3" />
            </svg>
          </div>
        </motion.div>

        {/* Trust row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400"
        >
          {[
            "Kostenlos & unverbindlich",
            "Spezialist für Handwerksbetriebe",
            "Ergebnisse in 30 Tagen",
          ].map((t) => (
            <span key={t} className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-orange" />
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
