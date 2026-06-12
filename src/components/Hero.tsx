import { useRef, useEffect, useState, type CSSProperties } from "react";
import { motion, AnimatePresence, useReducedMotion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { IconArrowRight, IconChevronDown, IconBrandWhatsapp } from "@tabler/icons-react";
import CalendlyButton from "./CalendlyButton";
import Magnetic from "./Magnetic";
import type { SiteContent } from "../data/content";

const WHATSAPP_URL =
  "https://wa.me/4917663244921?text=Hallo%20Angelo%2C%20ich%20komme%20%C3%BCber%20eure%20Website%20und%20h%C3%A4tte%20Interesse.";

// ─── Triangle config ──────────────────────────────────────────────────────────
interface TriangleCfg {
  id: string;
  top: string;
  left?: string;
  right?: string;
  size: number;
  rotate: number;
  rotX: number;
  rotY: number;
  opacity: number;
  blur: number;
  duration: number;
  yRange: number;
  xRange: number;
  delay: number;
  outline?: boolean;
  depth: 1 | 2 | 3;
}

const TRIANGLES: TriangleCfg[] = [
  // Depth 1 — foreground
  { id: "e",  top: "22%", left: "36%",  size: 54,  rotate: 48,   rotX: 68,  rotY: 38,   opacity: 0.44, blur: 0,  duration: 14, yRange: 22, xRange: 14, delay: 0.4, depth: 1 },
  { id: "h",  top: "38%", right: "6%",  size: 64,  rotate: -40,  rotX: 44,  rotY: -44,  opacity: 0.40, blur: 0,  duration: 16, yRange: 28, xRange: 18, delay: 1.8, depth: 1, outline: true },
  { id: "j",  top: "30%", left: "6%",   size: 48,  rotate: -14,  rotX: 54,  rotY: -36,  opacity: 0.38, blur: 0,  duration: 19, yRange: 26, xRange: 16, delay: 0.6, depth: 1, outline: true },
  { id: "l",  top: "46%", left: "50%",  size: 42,  rotate: -58,  rotX: 60,  rotY: 48,   opacity: 0.46, blur: 0,  duration: 13, yRange: 24, xRange: 12, delay: 2.2, depth: 1 },
  { id: "o",  top: "58%", left: "28%",  size: 38,  rotate: 22,   rotX: 55,  rotY: -30,  opacity: 0.35, blur: 0,  duration: 17, yRange: 20, xRange: 10, delay: 0.9, depth: 1, outline: true },
  { id: "p",  top: "15%", right: "22%", size: 44,  rotate: -70,  rotX: 62,  rotY: 35,   opacity: 0.40, blur: 0,  duration: 15, yRange: 25, xRange: 13, delay: 1.4, depth: 1 },
  // Depth 2 — midground
  { id: "a",  top: "5%",  left: "4%",   size: 155, rotate: 5,    rotX: 52,  rotY: -28,  opacity: 0.24, blur: 0,  duration: 28, yRange: 22, xRange: 11, delay: 0,   depth: 2 },
  { id: "b",  top: "8%",  right: "5%",  size: 115, rotate: -15,  rotX: -42, rotY: 36,   opacity: 0.28, blur: 0,  duration: 22, yRange: 27, xRange: 16, delay: 0.8, depth: 2 },
  { id: "c",  top: "56%", left: "1%",   size: 88,  rotate: -20,  rotX: 36,  rotY: 44,   opacity: 0.30, blur: 0,  duration: 18, yRange: 30, xRange: 14, delay: 1.2, depth: 2 },
  { id: "k",  top: "84%", left: "44%",  size: 68,  rotate: 28,   rotX: -40, rotY: 18,   opacity: 0.24, blur: 4,  duration: 21, yRange: 16, xRange: 10, delay: 1.5, depth: 2, outline: true },
  { id: "m",  top: "15%", left: "22%",  size: 60,  rotate: 32,   rotX: -46, rotY: 28,   opacity: 0.28, blur: 0,  duration: 20, yRange: 20, xRange: 12, delay: 1.0, depth: 2 },
  { id: "q",  top: "70%", right: "14%", size: 72,  rotate: 15,   rotX: 38,  rotY: -50,  opacity: 0.22, blur: 2,  duration: 25, yRange: 18, xRange: 9,  delay: 1.7, depth: 2 },
  { id: "r",  top: "42%", left: "16%",  size: 50,  rotate: -35,  rotX: -50, rotY: 32,   opacity: 0.26, blur: 0,  duration: 23, yRange: 22, xRange: 11, delay: 2.4, depth: 2 },
  // Depth 3 — background
  { id: "d",  top: "52%", right: "2%",  size: 195, rotate: 10,   rotX: -54, rotY: -20,  opacity: 0.10, blur: 28, duration: 36, yRange: 14, xRange: 7,  delay: 2,   depth: 3 },
  { id: "f",  top: "72%", left: "16%",  size: 98,  rotate: -10,  rotX: -36, rotY: 22,   opacity: 0.16, blur: 10, duration: 26, yRange: 18, xRange: 8,  delay: 3,   depth: 3 },
  { id: "g",  top: "2%",  left: "40%",  size: 275, rotate: 4,    rotX: 16,  rotY: -12,  opacity: 0.08, blur: 48, duration: 44, yRange: 8,  xRange: 5,  delay: 1,   depth: 3 },
  { id: "i",  top: "80%", right: "10%", size: 75,  rotate: 20,   rotX: -30, rotY: 30,   opacity: 0.20, blur: 6,  duration: 24, yRange: 20, xRange: 9,  delay: 2.5, depth: 3 },
  { id: "n",  top: "65%", left: "60%",  size: 85,  rotate: -6,   rotX: 28,  rotY: -40,  opacity: 0.13, blur: 8,  duration: 32, yRange: 15, xRange: 6,  delay: 2.8, depth: 3 },
  { id: "s",  top: "25%", right: "32%", size: 120, rotate: -22,  rotX: 44,  rotY: -18,  opacity: 0.09, blur: 20, duration: 38, yRange: 10, xRange: 5,  delay: 1.5, depth: 3 },
];

// ─── Dust particle config (deterministic) ────────────────────────────────────
const DUST = [
  { id:  1, left: "7%",  startY: "88%", size: 3,  opacity: 0.10, dur: 18, delay: 0,   drift:  18 },
  { id:  2, left: "18%", startY: "82%", size: 5,  opacity: 0.07, dur: 24, delay: 4,   drift: -14 },
  { id:  3, left: "31%", startY: "91%", size: 2,  opacity: 0.12, dur: 16, delay: 1.5, drift:  22 },
  { id:  4, left: "44%", startY: "85%", size: 4,  opacity: 0.08, dur: 21, delay: 7,   drift: -20 },
  { id:  5, left: "57%", startY: "89%", size: 6,  opacity: 0.07, dur: 26, delay: 2,   drift:  12 },
  { id:  6, left: "68%", startY: "80%", size: 3,  opacity: 0.11, dur: 19, delay: 5.5, drift: -24 },
  { id:  7, left: "79%", startY: "86%", size: 2,  opacity: 0.08, dur: 22, delay: 0.8, drift:  16 },
  { id:  8, left: "88%", startY: "92%", size: 5,  opacity: 0.07, dur: 28, delay: 3.2, drift: -10 },
  { id:  9, left: "12%", startY: "70%", size: 4,  opacity: 0.10, dur: 20, delay: 9,   drift:  26 },
  { id: 10, left: "25%", startY: "75%", size: 3,  opacity: 0.08, dur: 15, delay: 6,   drift: -18 },
  { id: 11, left: "38%", startY: "68%", size: 6,  opacity: 0.06, dur: 30, delay: 2.8, drift:  14 },
  { id: 12, left: "52%", startY: "77%", size: 2,  opacity: 0.11, dur: 17, delay: 11,  drift: -22 },
  { id: 13, left: "63%", startY: "72%", size: 5,  opacity: 0.07, dur: 23, delay: 0.4, drift:  20 },
  { id: 14, left: "74%", startY: "84%", size: 3,  opacity: 0.10, dur: 18, delay: 8,   drift: -16 },
  { id: 15, left: "92%", startY: "78%", size: 4,  opacity: 0.08, dur: 25, delay: 3.8, drift:  10 },
  { id: 16, left: "3%",  startY: "60%", size: 7,  opacity: 0.06, dur: 32, delay: 1.2, drift:  28 },
  { id: 17, left: "47%", startY: "95%", size: 2,  opacity: 0.12, dur: 14, delay: 6.5, drift: -12 },
  { id: 18, left: "83%", startY: "65%", size: 5,  opacity: 0.07, dur: 27, delay: 4.4, drift: -20 },
];

const FRONT  = TRIANGLES.filter(t => t.depth === 1);
const MIDDLE = TRIANGLES.filter(t => t.depth === 2);
const BACK   = TRIANGLES.filter(t => t.depth === 3);

interface HeroProps {
  data: SiteContent["hero"];
  calendlyUrl: string;
}


function RotatingWord({ words, reduced }: { words: string[]; reduced: boolean }) {
  const [index, setIndex] = useState(0);
  const safeWords = words.length > 0 ? words : ["mehr Wachstum."];

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setIndex(i => (i + 1) % safeWords.length), 2400);
    return () => clearInterval(id);
  }, [reduced, safeWords.length]);

  return (
    <span
      className="relative block overflow-hidden"
      style={{ minHeight: "1.05em" }}
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={index}
          initial={reduced ? { opacity: 1 } : { y: "110%", opacity: 0, filter: "blur(8px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={reduced ? { opacity: 1 } : { y: "-110%", opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="gradient-text block"
        >
          {safeWords[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

// ─── Typewriter headline (letters float in one by one) ───────────────────────
function TypewriterLine({ text, reduced }: { text: string; reduced: boolean }) {
  if (reduced) return <span className="block">{text}</span>;
  const chars = Array.from(text);
  return (
    <span className="block" aria-label={text}>
      {chars.map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          initial={{ opacity: 0, y: "0.5em", rotateX: -70, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
          transition={{
            delay: 0.5 + i * 0.045,
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block"
          style={{ whiteSpace: ch === " " ? "pre" : undefined }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero({ data, calendlyUrl }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const scanlineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 38, damping: 22 });
  const springY = useSpring(rawY, { stiffness: 38, damping: 22 });

  const f1x = useTransform(springX, v => v * 24);
  const f1y = useTransform(springY, v => v * 14);
  const f2x = useTransform(springX, v => v * 12);
  const f2y = useTransform(springY, v => v * 7);
  const f3x = useTransform(springX, v => v * 4);
  const f3y = useTransform(springY, v => v * 2);

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      rawX.set((e.clientX - (r.left + r.width  / 2)) / (r.width  / 2));
      rawY.set((e.clientY - (r.top  + r.height / 2)) / (r.height / 2));
    };
    const leave = () => { rawX.set(0); rawY.set(0); };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, [reduced, rawX, rawY]);

  // Scanline: a 1px white line sweeps once from top to bottom on page load
  useEffect(() => {
    if (reduced) return;
    const line = scanlineRef.current;
    if (!line) return;
    const tween = gsap.fromTo(
      line,
      { top: "-2px", opacity: 0 },
      {
        top: "100%",
        opacity: 0.05,
        duration: 3.2,
        delay: 0.4,
        ease: "power1.inOut",
        onComplete: () => { gsap.set(line, { opacity: 0 }); },
      }
    );
    return () => { tween.kill(); };
  }, [reduced]);

  return (
    <section
      id="hero"
      ref={ref}
      className="section-dark relative flex min-h-[95dvh] w-full flex-col overflow-hidden"
    >
      {/* Dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage: "radial-gradient(circle, #3A3D44 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Top accent bar */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-accent-gradient" />

      {/* Scanline (GSAP, sweeps once on load) */}
      <div
        ref={scanlineRef}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 z-20 h-px bg-white opacity-0"
      />

      {/* Ambient glows */}
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-[560px] w-[560px] rounded-full bg-orange/10 blur-[100px]" />
      <div aria-hidden className="pointer-events-none absolute -left-16 bottom-8 h-[460px] w-[460px] rounded-full bg-orange/6 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange/5 blur-[120px]" />

      {/* Dust particles */}
      {!reduced && (
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {DUST.map(d => (
            <motion.div
              key={d.id}
              style={{
                position: "absolute",
                left: d.left,
                top: d.startY,
                width: d.size,
                height: d.size,
                borderRadius: "50%",
                background: `rgba(236,160,100,${d.opacity})`,
                filter: `blur(${d.size > 4 ? 1.5 : 0.5}px)`,
              }}
              animate={{
                y: [0, -(90 + d.id * 8), -(180 + d.id * 6)],
                x: [0, d.drift * 0.5, d.drift],
                opacity: [0, d.opacity, d.opacity * 0.5, 0],
              }}
              transition={{
                duration: d.dur,
                delay: d.delay,
                repeat: Infinity,
                ease: "linear",
                times: [0, 0.3, 0.75, 1],
              }}
            />
          ))}
        </div>
      )}

      {/* Parallax triangle layers */}
      <motion.div className="pointer-events-none absolute inset-0" style={{ x: f3x, y: f3y }}>
        {BACK.map(t => <FloatingTriangle key={t.id} cfg={t} reduced={!!reduced} />)}
      </motion.div>
      <motion.div className="pointer-events-none absolute inset-0" style={{ x: f2x, y: f2y }}>
        {MIDDLE.map(t => <FloatingTriangle key={t.id} cfg={t} reduced={!!reduced} />)}
      </motion.div>
      <motion.div className="pointer-events-none absolute inset-0" style={{ x: f1x, y: f1y }}>
        {FRONT.map(t => <FloatingTriangle key={t.id} cfg={t} reduced={!!reduced} />)}
      </motion.div>

      {/* Central orange triangle — the dominant brand mark behind the headline */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[5] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.4 }}
          animate={
            reduced
              ? { opacity: 0.5, scale: 1 }
              : { opacity: 0.5, scale: [1, 1.07, 1], rotate: [0, 360] }
          }
          transition={
            reduced
              ? { duration: 0.5 }
              : {
                  opacity: { duration: 1.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] },
                  scale:   { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.2 },
                  rotate:  { duration: 70, repeat: Infinity, ease: "linear" },
                }
          }
          style={{ width: 200, height: 200, filter: "drop-shadow(0 0 50px rgba(234,88,12,0.45))" }}
        >
          <svg viewBox="0 0 100 100" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="hero-center-t" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EA580C" />
                <stop offset="100%" stopColor="#F97316" stopOpacity="0.7" />
              </linearGradient>
            </defs>
            <polygon points="50,4 96,88 4,88" fill="url(#hero-center-t)" />
            <polygon points="50,4 96,88 4,88" fill="none" stroke="rgba(255,200,150,0.4)" strokeWidth="1" />
          </svg>
        </motion.div>
      </div>

      {/* Main content */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 pb-16 pt-28 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange/30 bg-orange/10 px-4 py-1.5 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-orange" />
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
            {data.badge}
          </span>
        </motion.div>

        {/* Headline */}
        <h1
          className="font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.88] tracking-tight text-plaster"
          style={{ perspective: 600 }}
        >
          {/* Line 1 — stable, typewriter entrance */}
          <TypewriterLine text={data.headlineStable} reduced={!!reduced} />
          {/* Line 2 — rotating words */}
          <RotatingWord words={data.rotatingWords} reduced={!!reduced} />
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduced ? 0.2 : 1.3, duration: 0.9 }}
          className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-plaster/55 sm:text-lg"
        >
          {data.subtitle}
        </motion.p>

        {/* CTAs — Calendly + WhatsApp */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduced ? 0.3 : 1.5, duration: 0.8 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Magnetic strength={0.3}>
            <CalendlyButton
              url={calendlyUrl}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent-gradient px-8 py-4 text-base font-semibold text-white shadow-[0_14px_38px_-8px_rgba(234,88,12,0.55)] transition-all hover:shadow-[0_20px_50px_-8px_rgba(234,88,12,0.80)]"
            >
              {data.primaryCta}
              <IconArrowRight size={18} />
            </CalendlyButton>
          </Magnetic>
          <Magnetic strength={0.2}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-base font-semibold text-white shadow-[0_14px_38px_-8px_rgba(37,211,102,0.45)] transition-all hover:shadow-[0_20px_50px_-8px_rgba(37,211,102,0.7)]"
            >
              <IconBrandWhatsapp size={20} />
              WhatsApp schreiben
            </a>
          </Magnetic>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduced ? 0.4 : 1.7, duration: 0.8 }}
          className="mt-12 flex flex-wrap items-center justify-center"
        >
          {[
            { value: "50+",  label: "Betriebe"  },
            { value: "5+",   label: "Jahre"     },
            { value: "100%", label: "Handwerk"  },
          ].map((s, i) => (
            <div key={s.label} className="flex items-center">
              <div className="px-6 text-center first:pl-0 last:pr-0">
                <div className="font-display text-[clamp(2rem,4vw,2.6rem)] text-orange">{s.value}</div>
                <div className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-plaster/40">{s.label}</div>
              </div>
              {i < 2 && <div className="h-8 w-px bg-white/15" />}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduced ? 0.5 : 2, duration: 0.8 }}
        onClick={() =>
          document.getElementById("video-section")?.scrollIntoView({ behavior: "smooth" })
        }
        aria-label="Nach unten scrollen"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-2 text-plaster/40 transition-colors hover:text-plaster/70"
      >
        <span className="text-[10px] uppercase tracking-[0.35em]">Scroll</span>
        <IconChevronDown size={20} className="animate-bounce" />
      </motion.button>
    </section>
  );
}

// ─── FloatingTriangle ─────────────────────────────────────────────────────────
function FloatingTriangle({ cfg, reduced }: { cfg: TriangleCfg; reduced: boolean }) {
  const isLarge = cfg.size >= 88 && !cfg.outline;
  const pos: CSSProperties = {
    position: "absolute",
    width: cfg.size,
    height: cfg.size,
    top: cfg.top,
    filter: [
      cfg.blur ? `blur(${cfg.blur}px)` : "",
      `drop-shadow(0 0 ${Math.max(10, cfg.size * 0.18)}px rgba(234,88,12,${cfg.depth === 1 ? 0.35 : 0.22}))`,
    ].filter(Boolean).join(" "),
    pointerEvents: "none",
    ...(cfg.right !== undefined ? { right: cfg.right } : { left: cfg.left }),
  };

  return (
    <motion.div
      aria-hidden
      style={{ ...pos, transformPerspective: 260 } as CSSProperties}
      initial={{ opacity: 0, scale: 0.35, rotateX: cfg.rotX, rotateY: cfg.rotY, rotate: cfg.rotate }}
      animate={
        reduced
          ? { opacity: cfg.opacity, scale: 1, rotateX: cfg.rotX, rotateY: cfg.rotY }
          : {
              opacity: cfg.opacity,
              scale: 1,
              rotate: [cfg.rotate, cfg.rotate + 360],
              y: [0, -cfg.yRange, 0, cfg.yRange, 0],
              x: [0, cfg.xRange, 0, -cfg.xRange, 0],
              rotateX: [cfg.rotX - 30, cfg.rotX + 30, cfg.rotX - 30],
              rotateY: [cfg.rotY - 36, cfg.rotY + 36, cfg.rotY - 36],
            }
      }
      transition={
        reduced
          ? { duration: 0.5 }
          : {
              opacity:  { duration: 1,   delay: cfg.delay * 0.28 },
              scale:    { duration: 1.2, delay: cfg.delay * 0.28, ease: [0.22, 1, 0.36, 1] },
              rotate:   { duration: cfg.duration * 2.8, repeat: Infinity, ease: "linear",    delay: cfg.delay },
              y:        { duration: cfg.duration,        repeat: Infinity, ease: "easeInOut", delay: cfg.delay },
              x:        { duration: cfg.duration * 1.35, repeat: Infinity, ease: "easeInOut", delay: cfg.delay + 0.4 },
              rotateX:  { duration: cfg.duration * 0.88, repeat: Infinity, ease: "easeInOut", delay: cfg.delay + 0.3, repeatType: "reverse" },
              rotateY:  { duration: cfg.duration * 0.98, repeat: Infinity, ease: "easeInOut", delay: cfg.delay + 0.7, repeatType: "reverse" },
            }
      }
    >
      {/* Glassmorphism overlay on large triangles */}
      {isLarge && (
        <div
          className="absolute inset-0"
          style={{
            clipPath: "polygon(50% 4%, 96% 88%, 4% 88%)",
            background: "rgba(236,232,225,0.04)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
          }}
        />
      )}
      <svg viewBox="0 0 100 100" className="relative h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`g-${cfg.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#EA580C" stopOpacity="1"    />
            <stop offset="100%" stopColor="#FB923C" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id={`gs-${cfg.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#451203" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#C04A0A" stopOpacity="0.32" />
          </linearGradient>
        </defs>
        {cfg.outline ? (
          <>
            <polygon points="54,8 100,92 8,92" fill="none" stroke={`url(#gs-${cfg.id})`} strokeWidth="1.5" />
            <polygon points="50,4 96,88 4,88" fill="none" stroke={`url(#g-${cfg.id})`}  strokeWidth="2" />
          </>
        ) : (
          <>
            <polygon points="54,8 100,92 8,92"  fill={`url(#gs-${cfg.id})`} />
            <polygon points="50,4 96,88 4,88"   fill={`url(#g-${cfg.id})`} fillOpacity={isLarge ? 0.75 : 1} />
            <polygon points="50,4 96,88 4,88"   fill="none" stroke="rgba(251,146,60,0.32)" strokeWidth="1.5" />
            {/* specular highlight edge */}
            <line x1="50" y1="4" x2="4" y2="88" stroke="rgba(255,200,150,0.22)" strokeWidth="1" />
          </>
        )}
      </svg>
    </motion.div>
  );
}
