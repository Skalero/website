import { useRef } from "react";
import { motion, useInView, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { IconPhone, IconRocket, IconTrendingUp, IconTool, IconTarget, IconChartBar, IconClock, IconWorld, IconSpeakerphone, IconBrandInstagram, IconUsers } from "@tabler/icons-react";
import type { SiteContent } from "../data/content";

const FADE_UP = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const STAGGER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16 } },
};

const ICON_MAP: Record<string, React.ElementType> = {
  IconPhone,
  IconRocket,
  IconTrendingUp,
  IconTool,
  IconTarget,
  IconChartBar,
  IconClock,
  IconWorld,
  IconSpeakerphone,
  IconBrandInstagram,
  IconUsers,
};

/** Checkmark badge that draws its stroke when scrolled into view */
function CheckBadge({ reduced }: { reduced: boolean }) {
  return (
    <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-accent-gradient">
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none">
        <motion.path
          d="M5 12.5 L10 17.5 L19 7"
          stroke="white"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduced ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </span>
  );
}

interface ProzessProps {
  data: SiteContent["prozess"];
}

export default function Prozess({ data }: ProzessProps) {
  const ref = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useReducedMotion();

  // Line draws itself while the steps scroll through the viewport
  const { scrollYProgress } = useScroll({
    target: stepsRef,
    offset: ["start 0.85", "end 0.45"],
  });
  const lineProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });

  return (
    <section ref={ref} id="prozess" className="section-dark relative overflow-hidden py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Background-Life: slowly drifting orange dots */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        {[
          { top: "18%", left: "8%", size: 10, opacity: 0.13, dur: "7s", delay: "0s" },
          { top: "62%", left: "16%", size: 6, opacity: 0.15, dur: "9s", delay: "1.5s" },
          { top: "30%", left: "88%", size: 12, opacity: 0.12, dur: "8s", delay: "0.8s" },
          { top: "74%", left: "78%", size: 8, opacity: 0.14, dur: "10s", delay: "2.2s" },
        ].map((d, i) => (
          <span
            key={i}
            className="absolute animate-float-y rounded-full bg-orange"
            style={{
              top: d.top,
              left: d.left,
              width: d.size,
              height: d.size,
              opacity: d.opacity,
              animationDuration: d.dur,
              animationDelay: d.delay,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          variants={STAGGER}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-20 text-center"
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
          <motion.p variants={FADE_UP} className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-plaster/55">
            {data.subtitle}
          </motion.p>
        </motion.div>

        <motion.div
          ref={stepsRef}
          variants={STAGGER}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="relative grid gap-12 md:grid-cols-3 md:gap-8"
        >
          {/* Desktop: horizontal line that draws on scroll */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-10 hidden h-px overflow-hidden md:block"
          >
            <div className="absolute inset-0 bg-orange/12" />
            <motion.div
              className="absolute inset-0 origin-left bg-gradient-to-r from-orange/40 via-orange to-orange/40"
              style={reduced ? { scaleX: 1 } : { scaleX: lineProgress }}
            />
          </div>

          {/* Mobile: vertical line that draws on scroll */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-12 left-1/2 top-10 w-px -translate-x-1/2 overflow-hidden md:hidden"
          >
            <div className="absolute inset-0 bg-orange/12" />
            <motion.div
              className="absolute inset-0 origin-top bg-gradient-to-b from-orange/40 via-orange to-orange/40"
              style={reduced ? { scaleY: 1 } : { scaleY: lineProgress }}
            />
          </div>

          {data.steps.map((s, stepIdx) => {
            const Icon = ICON_MAP[s.icon] ?? IconPhone;
            return (
              <motion.div key={stepIdx} variants={FADE_UP} className="relative flex flex-col items-center text-center">
                <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-orange/25 bg-white/10 shadow-[0_0_0_6px_#0C0D0F]">
                  <div className="absolute inset-0 rounded-full bg-orange/8" />
                  <Icon size={28} className="relative text-orange" strokeWidth={1.5} />
                  <CheckBadge reduced={!!reduced} />
                </div>
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-orange/70">
                  {s.duration}
                </p>
                <h3 className="mb-3 font-display text-2xl tracking-tight text-plaster">
                  <span className="mr-2 text-orange/40">{String(stepIdx + 1).padStart(2, "0")}</span>
                  {s.title}
                </h3>
                <p className="max-w-xs text-sm leading-relaxed text-plaster/55">{s.body}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
