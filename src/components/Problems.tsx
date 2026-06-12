import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, animate, useInView } from "framer-motion";
import { IconQuote, IconArrowRight, IconGripHorizontal } from "@tabler/icons-react";
import type { SiteContent } from "../data/content";

const GAP = 20;

export default function Problems({ data }: { data: SiteContent["problems"] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const [maxDrag, setMaxDrag] = useState(0);
  const [step, setStep] = useState(0);
  const [active, setActive] = useState(0);
  const inView = useInView(sectionRef, { amount: 0.3, once: true });

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const card = cardRef.current;
      if (!track || !card) return;
      const parent = track.parentElement;
      const visible = parent ? parent.clientWidth : 0;
      setMaxDrag(Math.max(0, track.scrollWidth - visible));
      setStep(card.offsetWidth + GAP);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [data.items.length]);

  useEffect(() => {
    return x.on("change", (v) => {
      if (step <= 0) return;
      setActive(
        Math.min(data.items.length - 1, Math.max(0, Math.round(-v / step)))
      );
    });
  }, [x, step, data.items.length]);

  // gentle nudge animation on first appearance to hint draggability
  useEffect(() => {
    if (!inView || maxDrag <= 0) return;
    const controls = animate(x, [0, -40, 0], {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.4,
    });
    return () => controls.stop();
  }, [inView, maxDrag, x]);

  return (
    <section ref={sectionRef} className="relative bg-bg py-24 sm:py-32">
      <div aria-hidden className="absolute inset-0 noise opacity-50" />

      <div className="container relative mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.9] tracking-tight"
        >
          {data.headline}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-6 flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.3em] text-white/40"
        >
          <IconGripHorizontal size={14} />
          Ziehen zum Blättern
        </motion.div>
      </div>

      <div className="relative mt-12 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-bg to-transparent sm:w-24"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-bg to-transparent sm:w-24"
        />

        <motion.div
          ref={trackRef}
          drag="x"
          dragConstraints={{ left: -maxDrag, right: 0 }}
          dragElastic={0.12}
          style={{ x }}
          className="flex cursor-grab gap-5 px-6 active:cursor-grabbing sm:px-12 lg:px-24"
        >
          {data.items.map((item, i) => (
            <motion.div
              key={item.problem}
              ref={i === 0 ? cardRef : undefined}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="glass glass-hover group relative w-[78vw] max-w-[400px] shrink-0 overflow-hidden rounded-3xl p-7 sm:w-[420px]"
            >
              <div className="relative flex items-start gap-3">
                <IconQuote size={28} className="mt-1 shrink-0 text-orange" />
                <p className="select-none font-display text-2xl leading-tight text-white sm:text-3xl">
                  „{item.problem}"
                </p>
              </div>
              <div className="my-6 flex items-center gap-3">
                <span className="h-px flex-1 bg-white/15" />
                <span className="grid h-7 w-7 place-items-center rounded-full bg-accent-gradient text-white shadow-[0_0_20px_-2px_rgba(234,88,12,0.7)]">
                  <IconArrowRight size={14} stroke={3} />
                </span>
                <span className="h-px flex-1 bg-white/15" />
              </div>
              <p className="select-none text-[15px] leading-relaxed text-white/75">
                {item.solution}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="container relative mx-auto mt-8 flex items-center justify-center gap-2">
        {data.items.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => animate(x, -Math.min(maxDrag, i * step), { type: "spring", stiffness: 220, damping: 28 })}
            aria-label={`Pain Point ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              active === i ? "w-8 bg-orange" : "w-1.5 bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
