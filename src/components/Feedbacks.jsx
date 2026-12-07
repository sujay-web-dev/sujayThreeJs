import React, { useEffect, useState } from "react";

import { recognitions } from "../constants";
import { Reveal, SectionHeader, SectionWrapper } from "../hoc";

const Feedbacks = () => {
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (!preview) return undefined;
    const onKey = (e) => e.key === "Escape" && setPreview(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [preview]);

  return (
    <>
      <SectionHeader id="recognition" kicker="Awards · mentoring" />
      <Reveal as="h2" className="mt-14 font-display text-bone text-[40px] sm:text-[64px] leading-[1] tracking-tight">
        Recognition<span className="text-signal">.</span>
      </Reveal>

      <div className="mt-14 grid gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden md:grid-cols-2">
        {recognitions.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.08} className="bg-ink/90 p-6 sm:p-8 flex flex-col">
            <div className="flex items-start justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              <span className="text-signal">{String(i + 1).padStart(2, "0")}</span>
              <span>{item.date || "—"}</span>
            </div>
            <h3 className="mt-8 font-display text-bone text-[26px] sm:text-[30px] tracking-tight leading-tight">{item.title}</h3>
            <p className="mt-1 text-signal-soft text-[14px]">{item.org}</p>
            <p className="mt-4 text-[15px] text-muted leading-relaxed flex-1">{item.description}</p>
            {item.image && (
              <button
                type="button"
                onClick={() => setPreview(item)}
                className="mt-6 w-fit link-underline font-mono text-[11px] uppercase tracking-[0.16em] text-bone"
              >
                View certificate ↗
              </button>
            )}
          </Reveal>
        ))}
      </div>

      {preview && (
        <div
          className="fixed inset-0 z-[90] bg-ink/90 backdrop-blur flex items-center justify-center p-4"
          onClick={() => setPreview(null)}
          role="dialog"
          aria-modal="true"
          aria-label={preview.title}
        >
          <button
            type="button"
            className="absolute top-5 right-5 font-mono text-[12px] uppercase tracking-[0.16em] text-bone border border-white/20 rounded-full px-4 py-2"
            onClick={() => setPreview(null)}
          >
            Close ✕
          </button>
          <img
            src={preview.image}
            alt={preview.title}
            className="max-h-[85vh] max-w-full rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
};

export default SectionWrapper(Feedbacks, "recognition");
