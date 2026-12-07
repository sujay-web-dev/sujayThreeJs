import { motion } from "framer-motion";

import { sections } from "../constants";

// Fades/slides children in once when they scroll into view.
export const Reveal = ({ children, delay = 0, y = 28, className = "", as = "div" }) => {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
};

// Editorial section header: "02 — Experience ———— kicker"
export const SectionHeader = ({ id, kicker }) => {
  const meta = sections.find((s) => s.id === id);
  return (
    <Reveal className="flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.18em] text-muted">
      <span className="text-signal">{meta.index}</span>
      <span className="text-bone">{meta.title}</span>
      <span className="h-px flex-1 bg-white/10" />
      {kicker && <span className="hidden sm:inline">{kicker}</span>}
    </Reveal>
  );
};

// Wraps a section component with its anchor + layout. `data-section` feeds the HUD.
const SectionWrapper = (Component, idName) =>
  function HOC() {
    return (
      <section
        id={idName}
        data-section={idName}
        className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-24 sm:py-32 scroll-mt-16"
      >
        <Component />
      </section>
    );
  };

export default SectionWrapper;
