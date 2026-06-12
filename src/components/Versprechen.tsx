import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { IconArrowRight } from "@tabler/icons-react";
import CalendlyButton from "./CalendlyButton";
import type { SiteContent } from "../data/content";

interface VersprechenProps {
  data: SiteContent["versprechen"];
  calendlyUrl: string;
}

export default function Versprechen({ data, calendlyUrl }: VersprechenProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  return (
    <section ref={ref} id="versprechen" className="relative overflow-hidden bg-foreground py-32">
      {/* ambient glow */}
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-orange/10 blur-[100px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-orange/8 blur-[80px]" />

      {/* Background-Life: slowly floating triangles (pure CSS) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        {(
          [
            { top: "14%", left: "7%", size: 90, opacity: 0.08, dur: "9s", delay: "0s", rotate: 12, outline: true },
            { top: "60%", right: "8%", size: 120, opacity: 0.06, dur: "11s", delay: "1.6s", rotate: -18, outline: false },
            { top: "72%", left: "20%", size: 64, opacity: 0.1, dur: "8s", delay: "0.7s", rotate: 28, outline: true },
          ] as Array<{
            top: string;
            left?: string;
            right?: string;
            size: number;
            opacity: number;
            dur: string;
            delay: string;
            rotate: number;
            outline: boolean;
          }>
        ).map((t, i) => (
          <div
            key={i}
            className="absolute animate-float-y"
            style={{
              top: t.top,
              left: t.left,
              right: t.right,
              width: t.size,
              height: t.size,
              opacity: t.opacity,
              animationDuration: t.dur,
              animationDelay: t.delay,
              transform: `rotate(${t.rotate}deg)`,
            }}
          >
            <svg viewBox="0 0 100 100" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
              {t.outline ? (
                <polygon points="50,4 96,88 4,88" fill="none" stroke="#EA580C" strokeWidth="2" />
              ) : (
                <polygon points="50,4 96,88 4,88" fill="#EA580C" />
              )}
            </svg>
          </div>
        ))}
      </div>

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-xs font-semibold uppercase tracking-[0.3em] text-orange"
        >
          {data.eyebrow}
        </motion.p>

        {/* Big lines */}
        <div className="space-y-2">
          {data.lines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
              transition={{ duration: 0.9, delay: 0.1 + i * 0.18, ease: [0.16, 1, 0.3, 1] }}
              className={`font-display leading-[1] tracking-tight text-white whitespace-pre-line ${
                i === data.lines.length - 1
                  ? "text-[clamp(2rem,5.5vw,4rem)]"
                  : "text-[clamp(2.4rem,7vw,5.5rem)]"
              }`}
            >
              {line.includes("\n") ? (
                line.split("\n").map((part, j) => (
                  <span key={j} className={j === 1 ? "gradient-text" : ""}>
                    {part}
                    {j === 0 && <br />}
                  </span>
                ))
              ) : (
                line
              )}
            </motion.p>
          ))}
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto my-10 h-px w-24 origin-left bg-accent-gradient"
        />

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="mx-auto max-w-lg text-base leading-relaxed text-white/50"
        >
          {data.subtitle}
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-10"
        >
          <CalendlyButton
            url={calendlyUrl}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-accent-gradient px-9 py-4.5 text-base font-semibold text-white shadow-[0_16px_48px_-8px_rgba(234,88,12,0.6)] transition-all hover:shadow-[0_24px_60px_-8px_rgba(234,88,12,0.85)]"
          >
            Jetzt Erstgespräch buchen
            <IconArrowRight size={18} />
          </CalendlyButton>
        </motion.div>
      </div>
    </section>
  );
}
