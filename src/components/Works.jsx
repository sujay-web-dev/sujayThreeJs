import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { projects } from "../constants";
import { Reveal, SectionHeader, SectionWrapper } from "../hoc";
import { useMediaQuery } from "../hooks";

// Floating screenshot that follows the cursor while hovering a project row.
const HoverPreview = ({ project }) => {
  const ref = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      if (ref.current) ref.current.style.transform = `translate3d(${e.clientX + 24}px, ${e.clientY - 110}px, 0)`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div ref={ref} className="fixed left-0 top-0 z-40 pointer-events-none" aria-hidden>
      <AnimatePresence>
        {project && (
          <motion.img
            key={project.name}
            src={project.image}
            alt=""
            className="w-[340px] aspect-[16/9] object-cover rounded-xl border border-white/10 shadow-2xl"
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25 }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const Works = () => {
  const domains = useMemo(() => ["All", ...new Set(projects.map((p) => p.domain))], []);
  const [domain, setDomain] = useState("All");
  const [hovered, setHovered] = useState(null);
  const canHover = useMediaQuery("(hover: hover) and (min-width: 1024px)");
  const filtered = domain === "All" ? projects : projects.filter((p) => p.domain === domain);

  return (
    <>
      <SectionHeader id="projects" kicker="Side projects · open source" />
      <div className="mt-14 flex flex-wrap items-end justify-between gap-6">
        <Reveal as="h2" className="font-display text-bone text-[40px] sm:text-[64px] leading-[1] tracking-tight">
          Things I built<span className="text-signal">.</span>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-wrap gap-2" >
          {domains.map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={domain === d}
              onClick={() => setDomain(d)}
              className={`rounded-full px-4 py-1.5 font-mono text-[12px] uppercase tracking-[0.12em] border transition-colors ${
                domain === d ? "bg-bone text-ink border-bone" : "border-white/15 text-muted hover:text-bone hover:border-white/40"
              }`}
            >
              {d}
            </button>
          ))}
        </Reveal>
      </div>

      {canHover && <HoverPreview project={hovered} />}

      <ul className="mt-12 border-t border-white/10" onPointerLeave={() => setHovered(null)}>
        {filtered.map((project, i) => (
          <li key={project.name} onPointerEnter={() => setHovered(project)} className="project-row group border-b border-white/10">
            <div className="grid grid-cols-[40px_1fr] md:grid-cols-[60px_1.3fr_1fr_180px] gap-x-4 gap-y-3 items-center py-6">
              <span className="font-mono text-[12px] text-muted group-hover:text-signal transition-colors">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-4 min-w-0">
                {!canHover && (
                  <img src={project.image} alt="" loading="lazy" className="h-14 w-24 flex-none rounded-md object-cover border border-white/10" />
                )}
                <h3 className="font-display text-bone text-[22px] sm:text-[30px] leading-tight tracking-tight transition-transform duration-500 group-hover:translate-x-2">
                  {project.name}
                </h3>
              </div>
              <p className="col-start-2 md:col-start-auto text-[14px] text-muted leading-relaxed">
                {project.description}
                <span className="block mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-white/40">
                  {project.tags.join(" · ")}
                </span>
              </p>
              <div className="col-start-2 md:col-start-auto flex gap-2 md:justify-end font-mono text-[12px] uppercase tracking-[0.12em]">
                <a
                  href={project.source_code_link}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 px-3 py-1.5 text-bone hover:bg-bone hover:text-ink transition-colors"
                >
                  Code ↗
                </a>
                {project.web_link && (
                  <a
                    href={project.web_link}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/15 px-3 py-1.5 text-bone hover:bg-signal hover:border-signal hover:text-ink transition-colors"
                  >
                    Live ↗
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};

export default SectionWrapper(Works, "projects");
