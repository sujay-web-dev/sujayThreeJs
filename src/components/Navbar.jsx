import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { profile, sections } from "../constants";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled ? "bg-ink/80 backdrop-blur-md border-b border-white/5" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 h-16 flex items-center justify-between">
          <a href="#top" className="group flex items-center gap-3" aria-label="Back to top">
            <span className="grid place-items-center h-8 w-8 rounded-md bg-bone text-ink font-display font-bold text-[13px] tracking-tight">
              SW
            </span>
            <span className="hidden sm:block lg:hidden min-[1700px]:block font-mono text-[12px] uppercase tracking-[0.16em] text-bone">
              Sujay Wadavadagi
              <span className="text-muted"> / {profile.title}</span>
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-5 xl:gap-7 font-mono text-[12px] uppercase tracking-[0.14em]">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="nav-link text-muted hover:text-bone transition-colors">
                  <span className="text-signal/80 mr-1.5">{s.index}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={profile.resume}
              download={profile.resumeFileName}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-signal px-4 py-2 font-mono text-[12px] uppercase tracking-[0.14em] text-ink font-medium hover:bg-signal-soft transition-colors"
            >
              Resume ↓
            </a>
            <button
              type="button"
              className="lg:hidden font-mono text-[12px] uppercase tracking-[0.16em] text-bone border border-white/20 rounded-full px-4 py-2"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-30 bg-ink/95 backdrop-blur-md lg:hidden flex flex-col justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="space-y-3">
              {sections.map((s, i) => (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <a
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 font-display text-[42px] leading-none tracking-tight text-bone"
                  >
                    <span className="font-mono text-[12px] text-signal">{s.index}</span>
                    {s.title}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a
              href={profile.resume}
              download={profile.resumeFileName}
              onClick={() => setOpen(false)}
              className="mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-signal px-5 py-3 font-mono text-[13px] uppercase tracking-[0.14em] text-ink"
            >
              Download resume ↓
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
