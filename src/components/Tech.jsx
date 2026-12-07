import React from "react";

import { skillGroups } from "../constants";
import { Reveal, SectionHeader, SectionWrapper } from "../hoc";

const Tech = () => (
  <>
    <SectionHeader id="skills" kicker="Stack & practice" />
    <Reveal as="h2" className="mt-14 font-display text-bone text-[40px] sm:text-[64px] leading-[1] tracking-tight">
      The toolkit<span className="text-signal">.</span>
    </Reveal>

    <ul className="mt-14 border-t border-white/10">
      {skillGroups.map((group, i) => (
        <Reveal as="li" key={group.title} delay={i * 0.05}>
          <div className="skill-row group grid grid-cols-1 gap-3 md:grid-cols-[80px_280px_1fr] items-baseline py-6 border-b border-white/10">
            <span className="font-mono text-[12px] text-signal">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="font-display text-bone text-[22px] sm:text-[26px] tracking-tight transition-transform duration-500 group-hover:translate-x-2">
              {group.title}
            </h3>
            <p className="min-w-0 text-[15px] sm:text-[16px] leading-relaxed text-muted">
              {group.items.map((item, j) => (
                <React.Fragment key={item}>
                  <span className="text-bone/90 transition-colors group-hover:text-bone">{item}</span>
                  {j < group.items.length - 1 && <span className="mx-2 text-white/20">/</span>}
                </React.Fragment>
              ))}
            </p>
          </div>
        </Reveal>
      ))}
    </ul>
  </>
);

export default SectionWrapper(Tech, "skills");
