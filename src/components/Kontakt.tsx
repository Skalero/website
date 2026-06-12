import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  IconBrandInstagram,
  IconBrandTiktok,
  IconBrandLinkedin,
  IconBrandWhatsapp,
  IconArrowUpRight,
  IconCalendar,
} from "@tabler/icons-react";
import Magnetic from "./Magnetic";
import CalendlyButton from "./CalendlyButton";
import type { SiteContent } from "../data/content";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const WHATSAPP_URL =
  "https://wa.me/4917663244921?text=Hallo%20Angelo%2C%20ich%20komme%20%C3%BCber%20eure%20Website%20und%20h%C3%A4tte%20Interesse.";

interface KontaktProps {
  data: SiteContent["kontakt"];
  calendlyUrl: string;
  socials: SiteContent["socials"];
  brand: string;
}

export default function Kontakt({ data, calendlyUrl, socials, brand }: KontaktProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  const year = new Date().getFullYear();
  const repeated = (data.marquee + " ").repeat(6);

  // Marquee
  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;
    const inner = el.querySelector<HTMLDivElement>(".marquee-inner");
    if (!inner) return;
    const width = inner.scrollWidth / 2;
    const tween = gsap.to(inner, { x: -width, duration: 32, ease: "none", repeat: -1 });
    return () => { tween.kill(); };
  }, []);

  // Curtain reveal + staggered content
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    gsap.fromTo(
      wrapper,
      { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" },
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "power3.out",
        scrollTrigger: {
          trigger: wrapper,
          start: "top 85%",
          end: "top 20%",
          scrub: 1.2,
        },
      }
    );

    gsap.fromTo(
      [headingRef.current, linksRef.current],
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: wrapper,
          start: "top 70%",
          end: "top 30%",
          scrub: 0.8,
        },
      }
    );

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <section id="kontakt" className="relative scroll-mt-24">
      {/* Curtain wrapper — clip-path reveal */}
      <div
        ref={wrapperRef}
        className="relative overflow-hidden bg-[#0C0D0F]"
        style={{ clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" }}
      >
        {/* Radial orange glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 55% at 50% 20%, rgba(234,88,12,0.13) 0%, transparent 65%)",
          }}
        />
        {/* Noise texture */}
        <div aria-hidden className="absolute inset-0 noise opacity-25" />

        {/* Marquee */}
        <div ref={marqueeRef} className="relative overflow-hidden py-10 border-b border-white/5">
          <div className="marquee-inner flex whitespace-nowrap font-display text-[11vw] leading-none tracking-tight text-white/[0.05] sm:text-[8vw]">
            <span>{repeated}</span>
            <span>{repeated}</span>
          </div>
        </div>

        {/* Main CTA content */}
        <div className="container relative mx-auto px-6 pb-16 pt-10 sm:pb-24">
          <div ref={headingRef} className="mx-auto max-w-3xl text-center" style={{ opacity: 0 }}>
            {/* Skalero triangle */}
            <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center">
              <svg viewBox="0 0 60 52" className="h-full w-full">
                <defs>
                  <linearGradient id="footer-t" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#EA580C" />
                    <stop offset="100%" stopColor="#F97316" />
                  </linearGradient>
                </defs>
                <polygon points="30,2 58,50 2,50" fill="url(#footer-t)" />
              </svg>
            </div>

            <h2 className="font-display text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.9] tracking-tight text-white">
              Erstgespräch buchen
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/50 sm:text-lg">
              {data.subtitle}
            </p>

            {/* CTA Buttons */}
            <div ref={linksRef} className="relative mt-10 flex flex-col items-center gap-4" style={{ opacity: 0 }}>
              {/* Rotating accent rings */}
              <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2">
                <div className="h-48 w-48 border border-orange/20 motion-safe:animate-[spin_28s_linear_infinite]" style={{ borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%" }} />
                <div className="absolute inset-6 border border-orange/12 motion-safe:animate-[spin_20s_linear_infinite_reverse]" style={{ borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" }} />
              </div>

              {/* WhatsApp — main CTA */}
              <Magnetic strength={0.4}>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#25D366] px-9 py-5 text-base font-semibold text-white shadow-[0_20px_55px_-10px_rgba(37,211,102,0.55)] transition-all hover:shadow-[0_28px_65px_-10px_rgba(37,211,102,0.85)] sm:text-lg"
                >
                  <IconBrandWhatsapp size={22} />
                  Schreib uns auf WhatsApp
                </a>
              </Magnetic>

              {/* Calendly — secondary */}
              <CalendlyButton
                url={calendlyUrl}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-medium text-white/70 backdrop-blur-sm transition-all hover:border-orange/40 hover:bg-orange/10 hover:text-white"
              >
                <IconCalendar size={16} className="text-orange" />
                Oder Termin online buchen
                <IconArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </CalendlyButton>

              <p className="mt-1 text-xs text-white/25">{data.note}</p>
            </div>

            {/* Availability pulse */}
            <div className="mt-8 flex items-center justify-center gap-2 text-sm text-white/35">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              {data.availability}
            </div>
          </div>
        </div>

        {/* Footer bar */}
        <div className="relative border-t border-white/8">
          <div className="container mx-auto flex flex-col items-center justify-between gap-5 px-6 py-7 sm:flex-row">
            {/* Socials */}
            <div className="flex items-center gap-2">
              {[
                { href: socials.instagram, Icon: IconBrandInstagram, label: "Instagram" },
                { href: socials.tiktok, Icon: IconBrandTiktok, label: "TikTok" },
                { href: socials.linkedin, Icon: IconBrandLinkedin, label: "LinkedIn" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-white/10 bg-white/5 text-white/40 transition-all hover:border-orange hover:bg-orange hover:text-white"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>

            {/* Legal links */}
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs text-white/25">
              <span>© {year} {brand}</span>
              <a href="/impressum" className="transition-colors hover:text-white/55">Impressum</a>
              <a href="/datenschutz" className="transition-colors hover:text-white/55">Datenschutz</a>
              <a href="/agb" className="transition-colors hover:text-white/55">AGB</a>
            </div>

            {/* Logo mark */}
            <span className="font-display text-sm tracking-[0.25em] text-white/15">
              SKA<span className="text-orange/40">L</span>ERO
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
