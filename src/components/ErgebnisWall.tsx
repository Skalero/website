import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import type { SiteContent } from "../data/content";

function ResultCard({
  metric,
  label,
  context,
  col,
}: SiteContent["ergebnisse"]["items"][number]) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // scale: 0 → 1 → 1 → 0 as card scrolls through viewport
  const scale = useTransform(
    scrollYProgress,
    [0, 0.18, 0.45, 0.82, 1],
    reduced ? [1, 1, 1, 1, 1] : [0, 1, 1, 1, 0]
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.45, 0.82, 1],
    reduced ? [1, 1, 1, 1, 1] : [0, 1, 1, 1, 0]
  );

  // transform-origin: left/center/right by column
  const originMap = ["left center", "center center", "right center"];
  const origin = originMap[col] ?? "center center";

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity, transformOrigin: origin }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-bg p-8 transition-shadow hover:shadow-xl"
    >
      {/* Fine orange line that grows in from the left on hover */}
      <div
        aria-hidden
        className="absolute left-0 top-0 h-0.5 w-0 bg-accent-gradient transition-all duration-500 group-hover:w-full"
      />

      {/* Metric */}
      <div>
        <span className="font-display text-[clamp(3rem,6vw,5rem)] leading-none tracking-tight text-foreground transition-colors group-hover:text-orange">
          {metric}
        </span>
        <h3 className="mt-3 text-lg font-semibold text-foreground">{label}</h3>
      </div>

      {/* Context */}
      <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted">
        {context}
      </p>
    </motion.div>
  );
}

interface ErgebnisWallProps {
  data: SiteContent["ergebnisse"];
}

export default function ErgebnisWall({ data }: ErgebnisWallProps) {
  return (
    <section className="relative overflow-hidden bg-bg-alt py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Background-Life: ambient glows */}
      <div aria-hidden className="pointer-events-none absolute -right-20 top-8 z-0 h-72 w-72 rounded-full bg-orange/6 blur-[80px]" />
      <div aria-hidden className="pointer-events-none absolute -left-20 bottom-8 z-0 h-72 w-72 rounded-full bg-orange/6 blur-[80px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-orange">
            {data.eyebrow}
          </p>
          <h2 className="font-display text-[clamp(2.8rem,6vw,5rem)] leading-[0.9] tracking-tight text-foreground">
            {data.headline}
            <br />
            <span className="gradient-text">{data.headlineGradient}</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted">
            {data.subtitle}
          </p>
        </div>

        {/* Grid — cards animate individually on scroll */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((r, i) => (
            <ResultCard key={i} {...r} />
          ))}
        </div>
      </div>
    </section>
  );
}
