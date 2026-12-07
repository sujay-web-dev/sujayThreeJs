import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const LINES = [
  "resolving dependencies",
  "compiling 8 years of experience",
  "running regression suite",
  "deploying to production",
];

const DURATION = 1400; // ms. Short on purpose: recruiters should not wait.

// A brief "boot sequence" intro, shown once per browser session.
const Preloader = () => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return !sessionStorage.getItem("booted");
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return undefined;
    sessionStorage.setItem("booted", "1");
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / DURATION);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setVisible(false), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible]);

  const shown = Math.min(LINES.length, Math.floor(progress * LINES.length) + 1);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] bg-ink flex flex-col justify-between p-6 sm:p-10 cursor-pointer"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => setVisible(false)}
          aria-hidden
        >
          <div className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted flex justify-between">
            <span>sujay.wadavadagi</span>
            <span>build #2026</span>
          </div>

          <div>
            <ul className="font-mono text-[13px] sm:text-[14px] text-muted space-y-1.5 mb-8">
              {LINES.slice(0, shown).map((line, i) => (
                <li key={line}>
                  <span className="text-signal">›</span> {line}
                  {i < shown - 1 || progress === 1 ? <span className="text-bone"> ✓</span> : <span className="animate-pulse"> …</span>}
                </li>
              ))}
            </ul>
            <div className="flex items-end justify-between gap-6">
              <p className="font-display font-semibold text-bone text-[44px] sm:text-[88px] leading-none tracking-tightest">
                Sujay<span className="text-signal">.</span>
              </p>
              <p className="font-display text-bone text-[44px] sm:text-[88px] leading-none tabular-nums">
                {String(Math.round(progress * 100)).padStart(3, "0")}
              </p>
            </div>
            <div className="mt-6 h-px w-full bg-white/10">
              <div className="h-px bg-signal" style={{ width: `${progress * 100}%` }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
