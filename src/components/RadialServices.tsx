import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconWorld, IconSpeakerphone, IconBrandInstagram, IconVideo, type Icon } from "@tabler/icons-react";

interface ServiceNode {
  id: string; icon: Icon; title: string; sub: string; angle: number;
}
const NODES: ServiceNode[] = [
  { id: "web",     icon: IconWorld,           title: "Website",     sub: "die verkauft",    angle: -90 },
  { id: "ads",     icon: IconSpeakerphone,    title: "Meta Ads",    sub: "für Wachstum",    angle: 0   },
  { id: "social",  icon: IconBrandInstagram,  title: "Social Media",sub: "& Recruiting",    angle: 90  },
  { id: "content", icon: IconVideo,           title: "Content Day", sub: "vor Ort",         angle: 180 },
];

const CX = 300, CY = 300, R = 185;
const rad = (d: number) => (d * Math.PI) / 180;
const pos = (a: number) => ({ x: CX + R * Math.cos(rad(a)), y: CY + R * Math.sin(rad(a)) });

export default function RadialServices() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="relative overflow-hidden bg-bg-alt py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 55% 45% at 50% 50%, rgba(234,88,12,0.05) 0%, transparent 70%)" }} />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-orange/20 bg-orange/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-orange">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            Auf einen Blick
          </span>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.9] tracking-tight text-foreground">
            Dein digitales <span className="gradient-text">Gesamtpaket.</span>
          </h2>
        </motion.div>

        {/* Desktop: SVG orbital */}
        <div className="hidden lg:flex lg:items-center lg:justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
            style={{ width: 600, height: 600 }}
          >
            <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full">
              <defs>
                <linearGradient id="o-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#EA580C" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#F97316" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              {/* Outer decorative ring */}
              <motion.circle cx={CX} cy={CY} r={248} fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth="1" strokeDasharray="5 9"
                animate={{ rotate: 360 }} transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: `${CX}px ${CY}px` }}
              />
              {/* Orbit ring */}
              <motion.circle cx={CX} cy={CY} r={R} fill="none" stroke="rgba(234,88,12,0.2)" strokeWidth="1.5" strokeDasharray="8 12"
                animate={{ rotate: -360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: `${CX}px ${CY}px` }}
              />
              {/* Inner */}
              <circle cx={CX} cy={CY} r={75} fill="rgba(234,88,12,0.05)" stroke="rgba(234,88,12,0.2)" strokeWidth="1.5" />

              {/* Lines */}
              {NODES.map((n) => {
                const p = pos(n.angle);
                return (
                  <motion.line key={n.id} x1={CX} y1={CY} x2={p.x} y2={p.y}
                    stroke={active === n.id ? "rgba(234,88,12,0.6)" : "rgba(234,88,12,0.18)"}
                    strokeWidth={active === n.id ? 2 : 1} strokeDasharray="5 8"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, delay: 0.3 }}
                    style={{ transition: "stroke 0.3s, stroke-width 0.3s" }}
                  />
                );
              })}

              {/* Node circles */}
              {NODES.map((n, i) => {
                const p = pos(n.angle);
                const isActive = active === n.id;
                return (
                  <g key={n.id}>
                    <motion.circle cx={p.x} cy={p.y} r={isActive ? 36 : 29}
                      fill="none" stroke="rgba(234,88,12,0.2)" strokeWidth="1"
                      animate={{ scale: [1, 1.18, 1] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.6 }}
                      style={{ transformOrigin: `${p.x}px ${p.y}px` }}
                    />
                    <motion.circle cx={p.x} cy={p.y} r={isActive ? 30 : 24}
                      fill={isActive ? "rgba(234,88,12,0.95)" : "rgba(255,255,255,0.95)"}
                      stroke="rgba(234,88,12,0.5)" strokeWidth="1.5"
                      initial={{ scale: 0 }} animate={{ scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.5 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                      style={{ cursor: "pointer", transformOrigin: `${p.x}px ${p.y}px`, transition: "fill 0.3s, r 0.3s",
                        filter: isActive ? "drop-shadow(0 0 10px rgba(234,88,12,0.6))" : "drop-shadow(0 2px 8px rgba(0,0,0,0.1))" }}
                      onClick={() => setActive(isActive ? null : n.id)}
                    />
                  </g>
                );
              })}
            </svg>

            {/* HTML labels */}
            {NODES.map((n) => {
              const p = pos(n.angle);
              const NodeIcon = n.icon;
              const isActive = active === n.id;
              const ox = n.angle === 0 ? 52 : n.angle === 180 ? -52 : 0;
              const oy = n.angle === -90 ? -52 : n.angle === 90 ? 52 : 0;
              return (
                <button key={n.id} onClick={() => setActive(isActive ? null : n.id)}
                  aria-label={n.title}
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                  style={{ left: p.x, top: p.y }}
                >
                  <NodeIcon size={17} className={`transition-colors ${isActive ? "text-white" : "text-orange"}`} />
                  <div className="pointer-events-none absolute whitespace-nowrap text-center"
                    style={{ left: `calc(50% + ${ox}px)`, top: `calc(50% + ${oy}px)`, transform: "translate(-50%,-50%)" }}
                  >
                    <div className="font-display text-sm font-bold tracking-wide text-foreground">{n.title}</div>
                    <div className="text-xs text-gray-400">{n.sub}</div>
                  </div>
                </button>
              );
            })}

            {/* Center hub */}
            <div className="absolute flex flex-col items-center justify-center"
              style={{ left: CX, top: CY, transform: "translate(-50%,-50%)", width: 140, height: 140 }}
            >
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-orange/25 border-dashed"
              />
              <span className="font-display text-xl tracking-[0.22em] text-foreground">
                SKA<span className="text-orange">L</span>ERO
              </span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.28em] text-gray-400">Marketing</span>
            </div>

            <AnimatePresence>
              {active && (() => {
                const node = NODES.find((n) => n.id === active);
                if (!node) return null;
                return (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.22 }}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-xl border border-orange/20 bg-white px-5 py-3 text-center shadow-lg"
                  >
                    <div className="text-sm font-semibold text-foreground">{node.title}</div>
                    <div className="text-xs text-gray-400">{node.sub}</div>
                  </motion.div>
                );
              })()}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Mobile: 2×2 grid */}
        <div className="grid grid-cols-2 gap-4 lg:hidden">
          {NODES.map((n, i) => {
            const NodeIcon = n.icon;
            return (
              <motion.div key={n.id}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.1, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col items-center rounded-3xl border border-gray-100 bg-white p-6 text-center shadow-[0_2px_16px_-4px_rgba(0,0,0,0.07)] transition-shadow hover:shadow-[0_8px_32px_-8px_rgba(234,88,12,0.2)]"
              >
                <span className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-orange/10 text-orange ring-1 ring-orange/20 transition-colors group-hover:bg-orange group-hover:text-white">
                  <NodeIcon size={22} stroke={1.75} />
                </span>
                <div className="font-display text-xl tracking-tight text-foreground">{n.title}</div>
                <div className="mt-0.5 text-xs text-gray-400">{n.sub}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
