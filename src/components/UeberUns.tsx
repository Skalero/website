import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { IconBrandInstagram, IconBrandLinkedin, IconMapPin } from "@tabler/icons-react";
import type { SiteContent } from "../data/content";

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const CARD_GRADIENTS = [
  "from-orange/15 via-orange/5 to-transparent",
  "from-orange/10 via-orange/4 to-transparent",
  "from-orange/12 via-orange/6 to-transparent",
  "from-orange/8 via-orange/3 to-transparent",
];

function TeamCard({
  member,
  index,
  reduced,
}: {
  member: SiteContent["team"]["members"][number];
  index: number;
  reduced: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      custom={index}
      variants={CARD_VARIANTS}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-[0_4px_24px_-8px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-[0_12px_48px_-12px_rgba(234,88,12,0.22)]"
    >
      {/* Gradient overlay */}
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${CARD_GRADIENTS[index % CARD_GRADIENTS.length]} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />

      <div className="relative flex flex-col gap-5 p-7 sm:p-8">
        {/* Avatar + name */}
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-orange/20 to-orange/5">
            {member.imageUrl ? (
              <img
                src={member.imageUrl}
                alt={member.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-display text-2xl text-orange">
                  {member.name[0]}
                </span>
              </div>
            )}
            {/* Orange corner accent */}
            <span className="absolute bottom-0 right-0 h-4 w-4 rounded-tl-lg bg-orange/90" />
          </div>

          <div>
            <p className="font-display text-xl tracking-tight text-gray-900">{member.name}</p>
            <p className="text-sm font-medium text-orange">{member.role}</p>
            <div className="mt-1 flex items-center gap-1 text-xs text-gray-400">
              <IconMapPin size={11} />
              {member.location}
            </div>
          </div>
        </div>

        {/* Bio */}
        <p className="text-sm leading-relaxed text-gray-500">{member.bio}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {member.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-orange/20 bg-orange/8 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-orange"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Social links */}
        <div className="flex items-center gap-2 border-t border-gray-100 pt-4">
          <a
            href={member.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-gray-100 text-gray-400 transition-all hover:border-orange hover:bg-orange hover:text-white"
          >
            <IconBrandInstagram size={15} />
          </a>
          <a
            href={member.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-gray-100 text-gray-400 transition-all hover:border-orange hover:bg-orange hover:text-white"
          >
            <IconBrandLinkedin size={15} />
          </a>
          {!reduced && (
            <motion.span
              animate={hovered ? { x: 4, opacity: 1 } : { x: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="ml-auto text-xs font-medium text-orange"
            >
              Schreib uns →
            </motion.span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

interface UeberUnsProps {
  data: SiteContent["team"];
}

export default function UeberUns({ data }: UeberUnsProps) {
  const reduced = useReducedMotion();

  return (
    <section id="ueber-uns" className="section-light relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-orange/6 blur-[70px]" />
      <div aria-hidden className="pointer-events-none absolute -left-32 bottom-10 h-64 w-64 rounded-full bg-orange/4 blur-[60px]" />

      <div className="container relative mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-orange/20 bg-orange/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-orange">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            {data.eyebrow}
          </span>
          <h2 className="mt-5 font-display text-[clamp(2.4rem,5.5vw,4.8rem)] leading-[0.9] tracking-tight text-gray-900">
            {data.headline}{" "}
            <span className="gradient-text">{data.headlineGradient}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-500">
            {data.subtitle}
          </p>
        </motion.div>

        {/* Team cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:max-w-3xl lg:mx-auto">
          {data.members.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} reduced={!!reduced} />
          ))}
        </div>

        {/* Pull quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="relative mx-auto mt-14 max-w-2xl rounded-2xl border border-orange/15 bg-orange/5 p-7 pl-9 text-center sm:text-left"
        >
          <span aria-hidden className="absolute bottom-5 left-0 top-5 w-[2px] rounded-full bg-orange hidden sm:block" />
          <p className="text-base leading-relaxed text-gray-700 sm:text-lg">
            "{data.pullQuote}"
          </p>
          <p className="mt-2 text-sm font-semibold text-orange">{data.pullQuoteAuthor}</p>
        </motion.div>
      </div>
    </section>
  );
}
