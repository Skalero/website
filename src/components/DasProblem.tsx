import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { IconArrowRight, IconClick, IconBulb } from "@tabler/icons-react";
import CalendlyButton from "./CalendlyButton";
import type { SiteContent } from "../data/content";

const FADE_UP = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const STAGGER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

interface CardData {
  problem: string;
  solution: string;
}

function FlipCard({
  card,
  number,
  active,
  dimmed,
  onToggle,
  reduced,
}: {
  card: CardData;
  number: string;
  active: boolean;
  dimmed: boolean;
  onToggle: () => void;
  reduced: boolean;
}) {
  return (
    <motion.div
      variants={FADE_UP}
      animate={{ opacity: dimmed ? 0.4 : 1, scale: active ? 1.02 : 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="h-64"
      style={{ perspective: 1200 }}
    >
      <motion.button
        type="button"
        onClick={onToggle}
        aria-pressed={active}
        aria-label={active ? `Lösung: ${card.solution}` : `Problem: ${card.problem} — klicken für Lösung`}
        animate={{ rotateY: active ? 180 : 0 }}
        transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="preserve-3d relative h-full w-full cursor-pointer rounded-3xl text-left transition-shadow hover:ring-1 hover:ring-orange/20"
        style={{
          transformStyle: "preserve-3d",
          boxShadow: active
            ? "0 0 0 1.5px rgba(234,88,12,0.6), 0 18px 60px -12px rgba(234,88,12,0.45)"
            : "0 8px 30px -10px rgba(0,0,0,0.10)",
        }}
      >
        {/* Front — the problem */}
        <div
          className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-orange/15 bg-[#ECE8E1] p-8 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.3)]"
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
        >
          <span className="font-display text-4xl text-orange/40">{number}</span>
          <div>
            <h3 className="font-display text-2xl tracking-tight text-[#1A1C1E] sm:text-3xl">
              {card.problem}
            </h3>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-orange">
              <IconClick size={14} />
              Antippen für die Lösung
            </p>
          </div>
        </div>

        {/* Back — the solution */}
        <div
          className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl bg-[#EA580C] p-8 shadow-[0_8px_32px_-8px_rgba(234,88,12,0.55)]"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <span className="grid h-10 w-10 place-items-center rounded-full bg-white/20 text-white">
            <IconBulb size={20} />
          </span>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70">
              Unsere Lösung
            </p>
            <p className="mt-3 text-lg font-semibold leading-snug text-white">
              {card.solution}
            </p>
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
}

interface DasProblemProps {
  data: SiteContent["dasProblem"];
  calendlyUrl: string;
}

export default function DasProblem({ data, calendlyUrl }: DasProblemProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);

  return (
    <section ref={ref} id="das-problem" className="section-dark relative overflow-hidden py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Background-Life: slowly rotating triangle outlines */}
      <div
        aria-hidden
        className={`pointer-events-none absolute -left-12 top-10 z-0 h-[160px] w-[160px] opacity-[0.08] ${
          reduced ? "" : "animate-[spin_45s_linear_infinite]"
        }`}
      >
        <svg viewBox="0 0 100 100" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <polygon points="50,4 96,88 4,88" fill="none" stroke="#EA580C" strokeWidth="1.5" />
        </svg>
      </div>
      <div
        aria-hidden
        className={`pointer-events-none absolute -right-10 bottom-16 z-0 h-[120px] w-[120px] opacity-[0.06] ${
          reduced ? "" : "animate-[spin_55s_linear_infinite_reverse]"
        }`}
      >
        <svg viewBox="0 0 100 100" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <polygon points="50,4 96,88 4,88" fill="none" stroke="#EA580C" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Eyebrow + Headline */}
        <motion.div
          variants={STAGGER}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-16 text-center"
        >
          <motion.p variants={FADE_UP} className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-orange">
            {data.eyebrow}
          </motion.p>
          <motion.h2
            variants={FADE_UP}
            className="font-display text-[clamp(2.8rem,6vw,5rem)] leading-[0.9] tracking-tight text-plaster"
          >
            {data.headline}
            <br />
            <span className="gradient-text">{data.headlineGradient}</span>
          </motion.h2>
          <motion.p variants={FADE_UP} className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-plaster/55">
            {data.subtitle}
          </motion.p>
        </motion.div>

        {/* Flip cards */}
        <motion.div
          variants={STAGGER}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid gap-6 md:grid-cols-3"
        >
          {data.cards.map((card, i) => (
            <FlipCard
              key={i}
              card={card}
              number={String(i + 1).padStart(2, "0")}
              active={active === i}
              dimmed={active !== null && active !== i}
              onToggle={() => setActive(active === i ? null : i)}
              reduced={!!reduced}
            />
          ))}
        </motion.div>

        {/* CTA appears below */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={
            active !== null || inView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 24 }
          }
          transition={{ duration: 0.7, delay: active !== null ? 0.15 : 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 text-center"
        >
          <p className="mb-5 font-display text-2xl tracking-tight text-plaster sm:text-3xl">
            {data.ctaHeadline} <span className="gradient-text">{data.ctaHeadlineGradient}</span>
          </p>
          <CalendlyButton
            url={calendlyUrl}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent-gradient px-8 py-4 text-base font-semibold text-white shadow-[0_14px_38px_-8px_rgba(234,88,12,0.45)] transition-all hover:shadow-[0_20px_50px_-8px_rgba(234,88,12,0.70)]"
          >
            Kostenloses Erstgespräch
            <IconArrowRight size={18} />
          </CalendlyButton>
        </motion.div>
      </div>
    </section>
  );
}
