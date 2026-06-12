import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { SiteContent } from "../data/content";

export default function Faq({ data }: { data: SiteContent["faq"] }) {
  // Only one item open at a time — opening one closes the others
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-dark relative py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange/25 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute -right-32 top-32 h-[380px] w-[380px] rounded-full bg-orange/6 blur-[100px]" />

      <div className="container relative mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-orange/25 bg-orange/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-orange">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            {data.eyebrow}
          </span>
          <h2 className="mt-5 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-tight text-plaster">
            {data.headline}
          </h2>
        </motion.div>

        <div className="mx-auto mt-12 max-w-3xl">
          {data.items.map((item, idx) => {
            const isOpen = open === idx;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="mb-3 overflow-hidden rounded-2xl border border-orange/15 bg-[#ECE8E1] shadow-[0_4px_16px_-4px_rgba(0,0,0,0.25)]"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:text-orange"
                >
                  <span className="font-display text-xl tracking-tight text-[#1A1C1E] sm:text-2xl">{item.q}</span>
                  {/* Triangle indicator: rotates AND shifts grey → orange */}
                  <motion.span
                    aria-hidden
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-orange/20"
                  >
                    <svg viewBox="0 0 14 12" className="h-3 w-3.5">
                      <motion.polygon
                        points="7,12 0,0 14,0"
                        initial={false}
                        animate={{ fill: isOpen ? "#EA580C" : "#9CA3AF" }}
                        transition={{ duration: 0.35 }}
                      />
                    </svg>
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                        opacity: { duration: 0.3, ease: "easeOut" },
                      }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-orange/15 px-6 pb-5 pt-4 text-[15px] leading-relaxed text-[#1A1C1E]/65 sm:text-base">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
