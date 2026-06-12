import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const WORDS = ["Aufträge", "Wachstum", "Sichtbarkeit"];
const DURATION_MS = 2700;

export default function LoadingScreen() {
  const [count, setCount] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setCount(100); setDone(true); return; }

    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.floor(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setDone(true), 280);
      }
    };
    raf = requestAnimationFrame(tick);
    const wordTimer = window.setInterval(() => setWordIdx((i) => (i + 1) % WORDS.length), 850);
    return () => { cancelAnimationFrame(raf); window.clearInterval(wordTimer); };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col bg-white"
        >
          {/* Top accent bar */}
          <div className="h-1 w-full bg-accent-gradient" />

          <div className="flex flex-1 flex-col px-6 pb-12 pt-6 sm:px-10 sm:pt-10">
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl tracking-[0.25em] text-foreground sm:text-3xl">
                SKALERO
              </span>
              <span className="font-display text-2xl tabular-nums text-gray-300 sm:text-3xl">
                {String(count).padStart(3, "0")}
              </span>
            </div>

            <div className="mt-auto">
              <div className="overflow-hidden text-left">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={WORDS[wordIdx]}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-[18vw] leading-[0.9] tracking-tight text-foreground sm:text-[14vw]"
                  >
                    {WORDS[wordIdx]}
                  </motion.div>
                </AnimatePresence>
              </div>
              <p className="mt-4 max-w-md text-sm text-gray-400">
                Marketing für Handwerksbetriebe. Aus dem Handwerk. Fürs Handwerk.
              </p>
            </div>
          </div>

          <div className="relative h-[3px] w-full bg-gray-100">
            <motion.div
              className="absolute inset-y-0 left-0 bg-accent-gradient"
              style={{ width: `${count}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
