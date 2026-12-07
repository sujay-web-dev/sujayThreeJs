import React, { useEffect, useState } from "react";

import { experiences, sections } from "../constants";

// Fixed "pipeline HUD" (bottom-left): current section, release and scroll progress.
const Hud = () => {
  const [section, setSection] = useState(null);
  const [stage, setStage] = useState(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);

      const probe = window.innerHeight * 0.4;
      let current = null;
      document.querySelectorAll("[data-section]").forEach((el) => {
        if (el.getBoundingClientRect().top <= probe) current = el.dataset.section;
      });
      setSection(current);

      let currentStage = null;
      document.querySelectorAll("[data-stage]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= window.innerHeight * 0.7 && r.bottom > window.innerHeight * 0.2) currentStage = el.dataset.stage;
      });
      setStage(currentStage);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const meta = sections.find((s) => s.id === section);
  const release = experiences.find((e) => e.version === stage);

  return (
    <div
      aria-hidden
      className={`hidden lg:block fixed bottom-6 right-6 z-30 w-[260px] rounded-xl border border-white/10 bg-ink/75 backdrop-blur-md px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-all duration-500 ${
        section === "work" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <div className="flex justify-between">
        <span>
          Stage <span className="text-bone">{meta ? meta.index : "00"}</span>/{String(sections.length).padStart(2, "0")}
        </span>
        <span className="text-signal">● live</span>
      </div>
      <div className="mt-1.5 font-display normal-case tracking-tight text-bone text-[20px] leading-tight">
        {release ? (
          <>
            {release.version} <span className="text-muted text-[14px]">· {release.client || release.company}</span>
          </>
        ) : (
          meta?.title || "Init"
        )}
      </div>
      <div className="mt-2.5 flex items-center gap-3">
        <div className="h-[3px] flex-1 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full bg-signal" style={{ width: `${progress * 100}%` }} />
        </div>
        <span className="tabular-nums text-bone">{String(Math.round(progress * 100)).padStart(2, "0")}%</span>
      </div>
    </div>
  );
};

export default Hud;
