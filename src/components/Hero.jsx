import { Suspense, useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";

import { PHRASE_MS, heroPhrases, profile, stats } from "../constants";
import { PhraseModelCanvas } from "./canvas";
import { useAfterPageLoad, useCanAnimate3D, useInView as useInViewWhile } from "../hooks";

const ease = [0.22, 1, 0.36, 1];

const CountUp = ({ prefix = "", number, suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(reduced ? number : 0);

  useEffect(() => {
    if (!inView || reduced) return undefined;
    const controls = animate(0, number, { duration: 1.8, delay: 0.4, ease: "easeOut", onUpdate: setDisplay });
    return () => controls.stop();
  }, [inView, number, reduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {Math.round(display)}
      {suffix}
    </span>
  );
};

// "I build ___" with a procedural 3D model per phrase. "I build" stays put;
// the phrase, its context line and the 3D model change every PHRASE_MS.
const BuildLine = () => {
  const reduced = useReducedMotion();
  const canAnimate = useCanAnimate3D();
  const ready = useAfterPageLoad(canAnimate);
  const [boxRef, boxInView] = useInViewWhile();
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (reduced || hovering) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % heroPhrases.length), PHRASE_MS);
    return () => clearInterval(id);
  }, [reduced, hovering]);

  const phrase = heroPhrases[index];
  const next = () => setIndex((i) => (i + 1) % heroPhrases.length);

  return (
    <div
      className="mt-4 flex items-center gap-4 sm:gap-6 pointer-events-auto"
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => setHovering(false)}
    >
      <button
        ref={boxRef}
        type="button"
        onClick={next}
        aria-label={`Show next: currently ${phrase.text}`}
        className="model-box relative flex-none h-[92px] w-[92px] sm:h-[128px] sm:w-[128px] rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden"
      >
        {canAnimate && ready && (
          <Suspense fallback={null}>
            <div className="absolute inset-0 world-fade-in">
              <PhraseModelCanvas model={phrase.model} paused={!boxInView} />
            </div>
          </Suspense>
        )}
        <span className="absolute left-2 bottom-1.5 font-mono text-[10px] text-muted tabular-nums">
          {String(index + 1).padStart(2, "0")}/{String(heroPhrases.length).padStart(2, "0")}
        </span>
      </button>

      <div className="min-w-0 font-display">
        <p className="text-muted text-[20px] sm:text-[26px] leading-none">I build</p>
        {/* All phrases share one grid cell, so the line never changes width. */}
        <div className="mt-1.5 grid" aria-live="polite">
          {heroPhrases.map((p, i) => (
            <motion.span
              key={p.text}
              aria-hidden={i !== index}
              className="[grid-area:1/1] text-bone text-[26px] sm:text-[40px] leading-[1.1] tracking-tight"
              initial={false}
              animate={
                i === index
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: i < index ? -18 : 18, filter: "blur(6px)" }
              }
              transition={
                reduced
                  ? { duration: 0 }
                  : i === index
                    ? { duration: 0.5, delay: 0.12, ease }
                    : { duration: 0.22, ease: "easeIn" }
              }
            >
              {p.text}
              <span className="text-signal">.</span>
            </motion.span>
          ))}
        </div>
        <div className="mt-2.5 flex items-center gap-3">
          <div className="flex gap-1" aria-hidden>
            {heroPhrases.map((p, i) => (
              <span
                key={p.text}
                className={`h-[3px] rounded-full transition-all duration-500 ${
                  i === index ? "w-6 bg-signal" : "w-2 bg-white/20"
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted truncate">{phrase.context}</span>
        </div>
      </div>
    </div>
  );
};

const Clock = () => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="tabular-nums">
      {now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: profile.timeZone })} IST
    </span>
  );
};

const Hero = () => (
  <section id="top" className="relative z-10 min-h-[100svh] flex flex-col pt-24 sm:pt-28 pointer-events-none">
    <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-16 flex-1 flex flex-col">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] sm:text-[12px] uppercase tracking-[0.16em] text-muted"
      >
        <span>
          ({profile.title}) · {profile.location} · <Clock />
        </span>
        <span className="inline-flex items-center gap-2 text-bone">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
          </span>
          Open to senior roles
        </span>
      </motion.div>

      <div className="mt-[6vh] sm:mt-[7vh]">
        <h1 className="font-display font-semibold text-bone leading-[0.88] tracking-tightest text-[clamp(52px,min(10vw,17vh),156px)]">
          {[profile.firstName, profile.lastName].map((word, i) => (
            <span key={word} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.3 + i * 0.12, ease }}
              >
                {word}
                {i === 1 && <span className="text-signal">.</span>}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease }}
          className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,560px)_1fr] items-end"
        >
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-signal">{profile.role}</p>
            <BuildLine />
            <div className="mt-8 flex flex-wrap gap-3 pointer-events-auto">
              <a
                href={profile.resume}
                download={profile.resumeFileName}
                className="group inline-flex items-center gap-3 rounded-full bg-bone px-6 py-3.5 text-ink font-medium transition-colors hover:bg-signal"
              >
                Download resume
                <span className="transition-transform group-hover:translate-y-0.5">↓</span>
              </a>
              <a
                href="#work"
                className="group inline-flex items-center gap-3 rounded-full border border-white/20 bg-ink/40 backdrop-blur px-6 py-3.5 text-bone font-medium transition-colors hover:border-bone"
              >
                Enter the pipeline
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.ul
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="mt-auto pt-14 pb-8 grid grid-cols-2 lg:grid-cols-4 border-t border-white/10"
      >
        {stats.map((stat, i) => (
          <li
            key={stat.label}
            className={`py-5 pr-4 ${i % 2 === 1 ? "pl-4 border-l border-white/10" : ""} ${
              i >= 2 ? "border-t border-white/10 lg:border-t-0" : ""
            } ${i === 2 ? "lg:pl-4 lg:border-l" : ""}`}
          >
            <p className="font-display text-bone text-[34px] sm:text-[44px] leading-none tracking-tight">
              <CountUp {...stat} />
              <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.14em] text-signal align-middle">
                {stat.unit}
              </span>
            </p>
            <p className="mt-2 text-[13px] text-muted leading-snug max-w-[220px]">{stat.label}</p>
          </li>
        ))}
      </motion.ul>
    </div>
  </section>
);

export default Hero;
