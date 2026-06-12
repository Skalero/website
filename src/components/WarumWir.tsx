import { useRef, type ReactNode } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";
import {
  IconTool,
  IconTarget,
  IconPhone,
  IconChartBar,
  IconClock,
  IconRocket,
  IconTrendingUp,
  IconWorld,
  IconSpeakerphone,
  IconBrandInstagram,
  IconUsers,
} from "@tabler/icons-react";
import type { SiteContent } from "../data/content";

const FADE_UP = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const STAGGER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const ICON_MAP: Record<string, React.ElementType> = {
  IconTool,
  IconTarget,
  IconPhone,
  IconChartBar,
  IconClock,
  IconRocket,
  IconTrendingUp,
  IconWorld,
  IconSpeakerphone,
  IconBrandInstagram,
  IconUsers,
};

/** Slowly rotating triangle outline (SVG, stroke only) */
function TriangleOutline({
  size,
  className,
  spinClass,
  reduced,
}: {
  size: number;
  className?: string;
  spinClass: string;
  reduced: boolean;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute z-0 ${reduced ? "" : spinClass} ${className ?? ""}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <polygon
          points="50,4 96,88 4,88"
          fill="none"
          stroke="rgba(234,88,12,0.5)"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

/** Card with 3D tilt (max ±8°) + mouse-following spotlight — same mechanic as Leistungen */
function TiltCard({ children, reduced }: { children: ReactNode; reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  const px = useMotionValue(0.5); // 0..1 mouse position inside card
  const py = useMotionValue(0.5);

  const rotateXRaw = useTransform(py, [0, 1], [8, -8]);
  const rotateYRaw = useTransform(px, [0, 1], [-8, 8]);
  const rotateX = useSpring(rotateXRaw, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 180, damping: 22 });

  const spotX = useTransform(px, v => `${v * 100}%`);
  const spotY = useTransform(py, v => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${spotX} ${spotY}, rgba(234,88,12,0.10), rgba(255,255,255,0.05) 45%, transparent 70%)`;

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onMouseLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={reduced ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative h-full overflow-hidden rounded-3xl border border-gray-100 bg-white p-8 shadow-[0_2px_16px_-4px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_24px_70px_-18px_rgba(234,88,12,0.4)]"
      >
        {/* Glassmorphism spotlight that follows the mouse */}
        {!reduced && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: spotlight, backdropFilter: "blur(0.5px)" }}
          />
        )}
        {children}
      </motion.div>
    </div>
  );
}

interface WarumWirProps {
  data: SiteContent["warumWir"];
}

export default function WarumWir({ data }: WarumWirProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = !!useReducedMotion();

  return (
    <section ref={ref} id="warum-wir" className="section-light relative overflow-hidden py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange/30 to-transparent" />

      {/* Background-Life: rotating triangle outlines + radial glow */}
      <TriangleOutline size={140} spinClass="animate-[spin_40s_linear_infinite]" reduced={reduced} className="left-[4%] top-[8%] opacity-[0.08]" />
      <TriangleOutline size={200} spinClass="animate-[spin_55s_linear_infinite_reverse]" reduced={reduced} className="bottom-[6%] right-[3%] opacity-[0.08]" />
      <TriangleOutline size={90} spinClass="animate-[spin_35s_linear_infinite]" reduced={reduced} className="right-[10%] top-[44%] opacity-[0.08]" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange/6 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Header */}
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
            className="font-display text-[clamp(2.8rem,6vw,5rem)] leading-[0.9] tracking-tight text-foreground"
          >
            {data.headline}
            <br />
            <span className="gradient-text">{data.headlineGradient}</span>
          </motion.h2>
          <motion.p variants={FADE_UP} className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted">
            {data.subtitle}
          </motion.p>
        </motion.div>

        {/* Cards — 2 columns, last card centered */}
        <motion.div
          variants={STAGGER}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid gap-5 sm:grid-cols-2"
        >
          {data.items.map((g, i) => {
            const Icon = ICON_MAP[g.icon] ?? IconTool;
            const isLast = i === data.items.length - 1;
            return (
              <motion.div
                key={i}
                variants={FADE_UP}
                className={isLast ? "sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[calc(50%-0.625rem)]" : ""}
              >
                <TiltCard reduced={reduced}>
                  <div className="relative">
                    <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-orange/10">
                      <Icon size={26} className="text-orange" strokeWidth={1.5} />
                    </div>
                    <h3 className="mb-3 font-display text-2xl tracking-tight text-foreground">{g.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{g.text}</p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
