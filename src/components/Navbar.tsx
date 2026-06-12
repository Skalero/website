import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { IconX } from "@tabler/icons-react";
import CalendlyButton from "./CalendlyButton";
import { cn } from "../lib/cn";
import type { NavLink } from "../data/content";

interface NavbarProps {
  brand: string;
  logoUrl: string;
  navigation: NavLink[];
  calendlyUrl: string;
  ctaLabel: string;
}

export default function Navbar({ brand, logoUrl, navigation, calendlyUrl, ctaLabel }: NavbarProps) {
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  // Page scroll progress (0 at top → 1 at bottom)
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // show at top always
      if (y < 60) { setVisible(true); lastY.current = y; return; }
      // hide on scroll down, show on scroll up
      if (y > lastY.current + 6) setVisible(false);
      else if (y < lastY.current - 6) setVisible(true);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close menu on outside scroll
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener("scroll", close, { passive: true, once: true });
    return () => window.removeEventListener("scroll", close);
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: visible ? 0 : -80, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        {/* Scroll progress bar */}
        <motion.div
          aria-hidden
          className="absolute inset-x-0 top-0 z-10 h-[3px] bg-accent-gradient"
          style={{ scaleX: progress, transformOrigin: "left" }}
        />
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between px-6 py-4 transition-all duration-300",
            scrolled
              ? "border-b border-white/10 bg-[#0C0D0F]/90 shadow-sm backdrop-blur-xl"
              : "bg-transparent"
          )}
        >
          {/* Left — Hamburger */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menü öffnen"
            aria-expanded={open}
            className="group flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-[5px]"
          >
            <span
              className={cn(
                "block h-[1.5px] w-6 origin-center bg-white transition-all duration-300",
                open && "translate-y-[6.5px] rotate-45"
              )}
            />
            <span
              className={cn(
                "block h-[1.5px] w-6 bg-white transition-all duration-300",
                open && "opacity-0 scale-x-0"
              )}
            />
            <span
              className={cn(
                "block h-[1.5px] w-6 origin-center bg-white transition-all duration-300",
                open && "-translate-y-[6.5px] -rotate-45"
              )}
            />
          </button>

          {/* Center — Logo */}
          <a
            href="#hero"
            className="absolute left-1/2 -translate-x-1/2"
            aria-label={`${brand} Startseite`}
          >
            {logoUrl ? (
              <div className="overflow-hidden opacity-90 transition-opacity hover:opacity-70" style={{ width: 180, height: 48 }}>
                <img
                  src={logoUrl}
                  alt={brand}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 50%' }}
                />
              </div>
            ) : (
              <span className="font-display text-2xl tracking-[0.15em] text-foreground">
                SKA<span className="text-orange">L</span>ERO
              </span>
            )}
          </a>

          {/* Right — CTA */}
          <CalendlyButton
            url={calendlyUrl}
            className="inline-flex h-10 cursor-pointer items-center rounded-full bg-accent-gradient px-5 text-sm font-semibold text-white shadow-[0_6px_20px_-6px_rgba(234,88,12,0.5)] transition-all hover:shadow-[0_10px_28px_-6px_rgba(234,88,12,0.75)]"
          >
            <span className="hidden sm:inline">Erstgespräch buchen</span>
            <span className="sm:hidden">Termin</span>
          </CalendlyButton>
        </div>
      </motion.header>

      {/* Full-screen menu overlay */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-40 bg-foreground/30 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />

            {/* Menu panel */}
            <motion.nav
              key="menu"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 top-0 z-50 bg-[#F6F5F2] px-6 pb-8 pt-24 shadow-2xl"
            >
              {/* Close button */}
              <button
                onClick={() => setOpen(false)}
                aria-label="Menü schließen"
                className="absolute right-6 top-5 grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-gray-200 text-gray-600 hover:text-foreground"
              >
                <IconX size={18} />
              </button>

              {/* Nav links */}
              <ul className="flex flex-col gap-1">
                {navigation.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.07, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center gap-3 rounded-xl px-3 py-3.5 transition-colors hover:bg-orange/5"
                    >
                      <span className="font-display text-3xl tracking-tight text-foreground transition-colors group-hover:text-orange sm:text-4xl">
                        {link.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              {/* Divider + CTA */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.4 }}
                className="mt-8 border-t border-gray-100 pt-6"
              >
                <CalendlyButton
                  url={calendlyUrl}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent-gradient px-7 py-3.5 text-base font-semibold text-white shadow-[0_10px_30px_-8px_rgba(234,88,12,0.55)]"
                >
                  Erstgespräch buchen — kostenlos
                </CalendlyButton>
                <p className="mt-3 text-sm text-gray-400">30 Minuten · Unverbindlich · Direkt mit den Gründern</p>
              </motion.div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
