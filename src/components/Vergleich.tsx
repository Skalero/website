import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { IconCheck, IconX, IconArrowRight } from "@tabler/icons-react";
import CalendlyButton from "./CalendlyButton";
import type { SiteContent } from "../data/content";

const ROW_VARIANT = {
  hidden: { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
const STAGGER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

interface VergleichProps {
  data: SiteContent["vergleich"];
  calendlyUrl: string;
}

export default function Vergleich({ data, calendlyUrl }: VergleichProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = !!useReducedMotion();

  return (
    <section ref={ref} id="vergleich" className="section-dark relative overflow-hidden py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Background-Life */}
      <div
        aria-hidden
        className={`pointer-events-none absolute -left-16 top-12 z-0 h-[200px] w-[200px] opacity-[0.10] ${
          reduced ? "" : "animate-[spin_70s_linear_infinite]"
        }`}
      >
        <svg viewBox="0 0 100 100" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <polygon points="50,4 96,88 4,88" fill="none" stroke="#EA580C" strokeWidth="1.5" />
        </svg>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 -right-20 z-0 h-80 w-80 rounded-full bg-orange/10 blur-[80px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        {/* Header */}
        <motion.div
          variants={STAGGER}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-16 text-center"
        >
          <motion.p
            variants={ROW_VARIANT}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-orange"
          >
            {data.eyebrow}
          </motion.p>
          <motion.h2
            variants={ROW_VARIANT}
            className="font-display text-[clamp(2.6rem,5.5vw,4.6rem)] leading-[0.92] tracking-tight text-plaster"
          >
            {data.headline}
            <br />
            <span className="gradient-text">{data.headlineGradient}</span>
          </motion.h2>
        </motion.div>

        {/* Desktop table */}
        <motion.div
          variants={STAGGER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="hidden md:block"
        >
          {/* Header row */}
          <motion.div variants={ROW_VARIANT} className="grid grid-cols-[1fr_1.15fr_1.15fr] gap-x-0">
            <div className="px-5 py-4" />
            <div className="relative rounded-t-2xl border-x-2 border-t-2 border-orange/50 bg-gradient-to-b from-orange/10 to-orange/5 px-5 pb-4 pt-7 text-center">
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent-gradient px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white shadow-[0_8px_24px_-6px_rgba(234,88,12,0.5)]">
              Deine Wahl
              </span>
              <span className="font-display text-2xl tracking-tight text-plaster">Skalero</span>
            </div>
            <div className="px-5 pb-4 pt-7 text-center">
              <span className="font-display text-2xl tracking-tight text-plaster/35">
                Typische Agentur
              </span>
            </div>
          </motion.div>

          {/* Body rows */}
          {data.rows.map((row, i) => {
            const isLast = i === data.rows.length - 1;
            return (
              <motion.div
                key={row.kriterium}
                variants={ROW_VARIANT}
                className="grid grid-cols-[1fr_1.15fr_1.15fr]"
              >
                <div
                  className={`flex items-center px-5 py-5 text-sm font-medium text-plaster/80 ${
                    i > 0 ? "border-t border-white/8" : ""
                  }`}
                >
                  {row.kriterium}
                </div>
                <div
                  className={`flex items-start gap-2.5 border-x-2 border-orange/50 bg-gradient-to-b from-orange/5 to-orange/10 px-5 py-5 ${
                    i > 0 ? "border-t border-t-orange/15" : ""
                  } ${isLast ? "rounded-b-2xl border-b-2 border-b-orange/50" : ""}`}
                >
                  <IconCheck size={18} className="mt-0.5 shrink-0 text-green-500" strokeWidth={2.5} />
                  <span className="text-sm font-bold leading-snug text-plaster">{row.skalero}</span>
                </div>
                <div
                  className={`flex items-start gap-2.5 px-5 py-5 ${
                    i > 0 ? "border-t border-white/8" : ""
                  }`}
                >
                  <IconX size={18} className="mt-0.5 shrink-0 text-red-400" strokeWidth={2.5} />
                  <span className="text-sm leading-snug text-plaster/35">{row.andere}</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Mobile: stacked cards */}
        <motion.div
          variants={STAGGER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="space-y-4 md:hidden"
        >
          {data.rows.map(row => (
            <motion.div
              key={row.kriterium}
              variants={ROW_VARIANT}
              className="rounded-2xl border border-orange/15 bg-[#ECE8E1] p-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.25)]"
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#1A1C1E]/50">
                {row.kriterium}
              </p>
              <div className="flex items-start gap-2.5 rounded-xl border border-orange/30 bg-orange/10 p-3">
                <IconCheck size={17} className="mt-0.5 shrink-0 text-green-600" strokeWidth={2.5} />
                <span className="text-sm font-bold leading-snug text-[#1A1C1E]">{row.skalero}</span>
              </div>
              <div className="mt-2 flex items-start gap-2.5 p-3">
                <IconX size={17} className="mt-0.5 shrink-0 text-red-400" strokeWidth={2.5} />
                <span className="text-sm leading-snug text-[#1A1C1E]/40">{row.andere}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 text-center"
        >
          <p className="mb-5 font-display text-2xl tracking-tight text-plaster sm:text-3xl">
            {data.ctaHeadline} <span className="gradient-text">{data.ctaHeadlineGradient}</span>
          </p>
          <CalendlyButton
            url={calendlyUrl}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent-gradient px-8 py-4 text-base font-semibold text-white shadow-[0_14px_38px_-8px_rgba(234,88,12,0.45)] transition-all hover:shadow-[0_20px_50px_-8px_rgba(234,88,12,0.70)]"
          >
            Jetzt Erstgespräch buchen
            <IconArrowRight size={18} />
          </CalendlyButton>
        </motion.div>
      </div>
    </section>
  );
}
