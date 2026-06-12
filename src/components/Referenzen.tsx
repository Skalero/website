import { motion } from "framer-motion";
import { IconQuote } from "@tabler/icons-react";
import type { SiteContent } from "../data/content";

export default function Referenzen({ data }: { data: SiteContent["referenzen"] }) {
  return (
    <section id="referenzen" className="relative scroll-mt-24 bg-bg py-24 sm:py-32">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            {data.eyebrow}
          </span>
          <h2 className="mt-5 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-tight text-white">
            {data.headline}
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
          }}
          className="mt-14 flex flex-col gap-4 lg:flex-row"
        >
          {data.items.map((t) => (
            <motion.figure
              key={t.name + t.quote}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="glass glass-hover group relative flex-1 overflow-hidden rounded-[2rem] p-6 sm:p-7"
            >
              <IconQuote size={22} className="text-orange" />
              <blockquote className="mt-3 text-[15px] leading-relaxed text-white/85 sm:text-base">
                „{t.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-orange/15 font-display text-sm tracking-wider text-orange-light">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-muted">{t.branche}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
