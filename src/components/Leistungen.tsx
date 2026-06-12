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
  IconWorld,
  IconSpeakerphone,
  IconBrandInstagram,
  IconUsers,
  IconCheck,
  IconBrandWhatsapp,
  IconArrowRight,
} from "@tabler/icons-react";
import CalendlyButton from "./CalendlyButton";
import type { SiteContent } from "../data/content";

const WHATSAPP_URL =
  "https://wa.me/4917663244921?text=Hallo%20Angelo%2C%20ich%20komme%20%C3%BCber%20eure%20Website%20und%20h%C3%A4tte%20Interesse.";

const FADE_UP = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const STAGGER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const ICON_MAP: Record<string, React.ElementType> = {
  IconWorld,
  IconSpeakerphone,
  IconBrandInstagram,
  IconUsers,
};

/** Card with 3D tilt (max ±8°) + mouse-following spotlight */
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
    <div style={{ perspective: 1000 }}>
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

interface LeistungenProps {
  data: SiteContent["leistungen"];
  calendlyUrl: string;
}

export default function Leistungen({ data, calendlyUrl }: LeistungenProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useReducedMotion();

  return (
    <section ref={ref} id="leistungen" className="section-light relative py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange/20 to-transparent" />
      {/* ambient glow */}
      <div aria-hidden className="pointer-events-none absolute -left-40 top-24 h-[420px] w-[420px] rounded-full bg-orange/5 blur-[100px]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 bottom-20 h-[380px] w-[380px] rounded-full bg-orange/4 blur-[90px]" />

      <div className="relative mx-auto max-w-6xl px-6">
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
            {data.headline.split(",")[0]},
            <br />
            <span className="gradient-text">{data.headline.split(",")[1]?.trim() ?? "was dein Betrieb braucht."}</span>
          </motion.h2>
          <motion.p variants={FADE_UP} className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted">
            {data.subtitle}
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={STAGGER}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid gap-5 sm:grid-cols-2"
        >
          {data.items.map((item, i) => {
            const Icon = ICON_MAP[item.icon] ?? IconWorld;
            return (
              <motion.div key={i} variants={FADE_UP}>
                <TiltCard reduced={!!reduced}>
                  <div className="relative">
                    {/* Icon */}
                    <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-orange/10">
                      <Icon size={26} className="text-orange" strokeWidth={1.5} />
                    </div>

                    <h3 className="mb-3 font-display text-2xl tracking-tight text-foreground">{item.title}</h3>
                    <p className="mb-5 text-sm leading-relaxed text-muted">{item.description}</p>

                    {/* Bullets */}
                    <ul className="space-y-2">
                      {item.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-2.5 text-sm text-gray-700">
                          <IconCheck size={15} className="mt-0.5 shrink-0 text-orange" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Honest pitch + double CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-16 max-w-2xl text-center"
        >
          <p className="font-display text-[clamp(1.6rem,3.5vw,2.4rem)] leading-tight tracking-tight text-foreground">
            Manchmal brauchst du keine Website. Manchmal nur Ads.{" "}
            <span className="gradient-text">Manchmal beides.</span>
          </p>
          <p className="mt-3 text-base text-muted">
            Im Gespräch finden wir das raus.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-base font-semibold text-white shadow-[0_14px_38px_-8px_rgba(37,211,102,0.45)] transition-all hover:shadow-[0_20px_50px_-8px_rgba(37,211,102,0.7)] sm:w-auto"
            >
              <IconBrandWhatsapp size={20} />
              Direkt per WhatsApp
            </a>
            <CalendlyButton
              url={calendlyUrl}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent-gradient px-8 py-4 text-base font-semibold text-white shadow-[0_14px_38px_-8px_rgba(234,88,12,0.5)] transition-all hover:shadow-[0_20px_50px_-8px_rgba(234,88,12,0.75)] sm:w-auto"
            >
              Erstgespräch buchen
              <IconArrowRight size={18} />
            </CalendlyButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
