import React, { Suspense, useEffect } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import "lenis/dist/lenis.css";

import { About, Contact, Experience, Feedbacks, Hero, Hud, Marquee, Navbar, Preloader, Tech, Works, WorldCanvas } from "./components";
import { useAfterPageLoad, useCanAnimate3D, useMediaQuery } from "./hooks";
import { profile } from "./constants";

// Buttery scroll (also smooths the scroll-driven camera). Skipped for reduced motion.
const useSmoothScroll = (enabled) => {
  useEffect(() => {
    if (!enabled) return undefined;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1, anchors: { offset: -64 } });
    return () => lenis.destroy();
  }, [enabled]);
};

const World = () => {
  const canAnimate = useCanAnimate3D();
  const ready = useAfterPageLoad(canAnimate);
  const isLarge = useMediaQuery("(min-width: 1024px)");

  return (
    <>
      <div className="world-fallback fixed inset-0 z-0" aria-hidden />
      {canAnimate && ready && (
        <div className="fixed inset-0 z-0 world-fade-in" aria-hidden>
          <Suspense fallback={null}>
            <WorldCanvas />
          </Suspense>
        </div>
      )}
      {/* Readability veil: text sits on the left on desktop, everywhere on phones. */}
      <div className={`fixed inset-0 z-[1] pointer-events-none ${isLarge ? "veil-desktop" : "veil-mobile"}`} aria-hidden />
      <div className="grain fixed inset-0 z-[2] pointer-events-none" aria-hidden />
    </>
  );
};

const App = () => {
  const canAnimate = useCanAnimate3D();
  useSmoothScroll(canAnimate);

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative bg-ink text-bone">
      <Preloader />
      <World />
      <Navbar />
      <main className="relative">
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Tech />
        <Works />
        <Feedbacks />
        <Contact />
      </main>
      <footer className="relative z-10 border-t border-white/10 bg-ink/80">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-8 flex flex-wrap justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Designed & built in Bengaluru · React · three.js</span>
          <a href="#top" className="text-bone hover:text-signal transition-colors">
            Back to top ↑
          </a>
        </div>
      </footer>
      <Hud />
    </div>
    </MotionConfig>
  );
};

export default App;
